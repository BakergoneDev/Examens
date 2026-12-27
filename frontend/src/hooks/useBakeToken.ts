"use client";

import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { type Hash, parseEther, TransactionReceiptNotFoundError } from "viem";
import { useConnection, useReadContracts, useTransactionReceipt, useWriteContract } from "wagmi";
import { bakeTokenAbi, getBakeTokenAddress, getFaucetAction, getFaucetErrorMessage } from "../lib/bake-token.ts";
import { network } from "../lib/network.ts";

export function useBakeReceipt(hash?: Hash) {
  const client = useQueryClient();
  const receipt = useTransactionReceipt({
    hash,
    chainId: network.id,
    query: { retry: true, retryDelay: 4000, staleTime: Infinity },
  });

  useEffect(() => {
    if (receipt.data) void client.invalidateQueries({ queryKey: ["readContracts"] });
  }, [client, receipt.data]);

  return receipt;
}

export function useCooldown(next: bigint, updatedAt: number, refetch: () => void) {
  const expires = Number(next) * 1000;
  useEffect(() => {
    if (expires <= updatedAt) return;
    const timer = setTimeout(() => refetch(), expires - Date.now());
    return () => clearTimeout(timer);
  }, [expires, updatedAt, refetch]);
  return expires > updatedAt;
}

export function useBakeToken() {
  const { address: account, chainId, isConnected } = useConnection();
  const address = getBakeTokenAddress();
  const enabled = Boolean(isConnected && account && address && chainId === network.id);
  const lock = useRef(false);
  const write = useWriteContract();
  const receipt = useBakeReceipt(write.data);

  const reads = useReadContracts({
    chainId: network.id,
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
  const coolingDown = useCooldown(enabled ? nextClaim : 0n, dataUpdatedAt, refetch);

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
  if (receipt.failureReason || receipt.fetchStatus === "paused") {
    error = receipt.fetchStatus !== "paused" &&
      receipt.failureReason instanceof TransactionReceiptNotFoundError
      ? "Waiting for transaction confirmation."
      : "Network error. Waiting for transaction confirmation.";
  }

  return {
    ...action,
    busy: ownClaim && action.busy,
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
