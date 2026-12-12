"use client";

import { useEffect, useRef } from "react";
import { parseEther, TransactionReceiptNotFoundError } from "viem";
import { useConnection, useReadContracts, useTransactionReceipt, useWriteContract } from "wagmi";
import { bakeTokenAbi, getBakeTokenAddress, getFaucetAction, getFaucetErrorMessage } from "../lib/bake-token.ts";
import { network } from "../lib/network.ts";

export function useBakeToken() {
  const { address: account, chainId, isConnected } = useConnection();
  const address = getBakeTokenAddress();
  const enabled = Boolean(isConnected && account && address && chainId === network.id);
  const lock = useRef(false);
  const write = useWriteContract();

  const receipt = useTransactionReceipt({
    hash: write.data,
    chainId: network.id,
    query: { retry: true, retryDelay: 4000, staleTime: Infinity },
  });

  const reads = useReadContracts({
    chainId: network.id,
    scopeKey: receipt.data?.transactionHash,
    allowFailure: false,
    contracts: address && account ? [
      { address, abi: bakeTokenAbi, functionName: "balanceOf", args: [account] },
      { address, abi: bakeTokenAbi, functionName: "balanceOf", args: [address] },
      { address, abi: bakeTokenAbi, functionName: "nextFaucetClaim", args: [account] },
    ] : [],
    query: { enabled },
  });

  const [balance, reserve, nextClaim = 0n] = reads.data ?? [];
  const { dataUpdatedAt, refetch } = reads;
  const lowReserve = reserve !== undefined && reserve < parseEther("5");
  const expires = Number(nextClaim) * 1000;
  const coolingDown = expires > dataUpdatedAt;

  useEffect(() => {
    if (!enabled || expires <= dataUpdatedAt) return;
    const timer = setTimeout(() => refetch(), expires - Date.now());
    return () => clearTimeout(timer);
  }, [enabled, dataUpdatedAt, expires, refetch]);

  const eligible = enabled && reads.isSuccess && !reads.isFetching && !lowReserve && !coolingDown;
  const action = getFaucetAction(eligible, write.status, receipt.data?.status);
  const ownClaim = enabled && write.variables?.account === account;

  function claim() {
    if (!action.canClaim || lock.current || !address || !account) return;
    lock.current = true;
    write.mutate({
      address,
      abi: bakeTokenAbi,
      account,
      chainId: network.id,
      functionName: "claimFaucet",
    }, {
      onError: () => { void refetch(); },
      onSettled: () => { lock.current = false; },
    });
  }

  let error = getFaucetErrorMessage(write.error) ?? action.error;
  if (receipt.failureReason) {
    error = receipt.failureReason instanceof TransactionReceiptNotFoundError
      ? "Waiting for transaction confirmation."
      : "Network error. Waiting for transaction confirmation.";
  }

  return {
    ...action,
    claim,
    enabled,
    balance,
    lowReserve,
    connected: isConnected,
    configured: Boolean(address),
    loading: enabled && reads.isPending,
    readError: enabled && reads.isError,
    nextClaim: coolingDown ? nextClaim : undefined,
    confirming: ownClaim && write.isPending,
    confirmed: ownClaim && receipt.data?.status === "success",
    error: ownClaim ? error : undefined,
  };
}
