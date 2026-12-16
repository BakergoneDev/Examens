"use client";

import { useEffect, useRef } from "react";
import { isAddressEqual } from "viem";
import { useConnection, useReadContracts, useWriteContract } from "wagmi";
import { bakeTokenAbi, getBakeTokenAddress, getFaucetErrorMessage } from "@/lib/bake-token";
import { attemptCost, gameAbi, gameAddress } from "@/lib/game-contract";
import { network } from "@/lib/network";
import { useBakeReceipt, useCooldown } from "./useBakeToken";

export function useGame() {
  const { address: account, chainId, isConnected } = useConnection();
  const token = getBakeTokenAddress();
  const write = useWriteContract();
  const receipt = useBakeReceipt(write.data);
  const lock = useRef(false);
  const { reset } = write;

  useEffect(() => {
    lock.current = false;
    reset();
  }, [account, chainId, reset]);

  const reads = useReadContracts({
    chainId: network.id,
    allowFailure: false,
    contracts: account && token && gameAddress ? [
      { address: gameAddress, abi: gameAbi, functionName: "token" },
      { address: gameAddress, abi: gameAbi, functionName: "nextAttempt", args: [account] },
      { address: token, abi: bakeTokenAbi, functionName: "balanceOf", args: [account] },
      { address: token, abi: bakeTokenAbi, functionName: "allowance", args: [account, gameAddress] },
    ] : [],
    query: { enabled: Boolean(isConnected && account && token && gameAddress && chainId === network.id) },
  });

  const [gameToken, next = 0n, balance = 0n, allowance = 0n] = reads.data ?? [];
  const cooldown = useCooldown(next, reads.dataUpdatedAt, reads.refetch);
  const needsApproval = allowance < attemptCost;
  const busy = write.isPending || (write.isSuccess && !receipt.data);
  const started = isConnected && chainId === network.id && write.variables?.account === account &&
    write.variables?.functionName === "startAttempt" && receipt.data?.status === "success";

  let message = "";
  if (!isConnected) message = "Connect wallet to play.";
  else if (chainId !== network.id) message = "Wrong network.";
  else if (!token || !gameAddress) message = "Game unavailable.";
  else if (reads.isError) message = "Could not load game data.";
  else if (!gameToken) message = "Loading…";
  else if (!isAddressEqual(gameToken, token)) message = "Wrong game token.";
  else if (cooldown) message = `Next attempt: ${new Date(Number(next) * 1000).toLocaleString()}`;
  else if (balance < attemptCost) message = "You need 5 BAKE to play.";

  const canSubmit = !message && !busy && !reads.isFetching;

  function submit() {
    if (!canSubmit || lock.current || !account || !gameAddress || !token) return;
    lock.current = true;
    const options = { onSettled: () => { lock.current = false; } };
    const player = { account, chainId: network.id };
    if (needsApproval) {
      write.mutate({
        ...player, address: token, abi: bakeTokenAbi,
        functionName: "approve", args: [gameAddress, attemptCost],
      }, options);
    } else {
      write.mutate({
        ...player, address: gameAddress, abi: gameAbi, functionName: "startAttempt",
      }, options);
    }
  }

  let label = needsApproval && !message ? "Approve 5 BAKE" : "Start game (5 BAKE)";
  if (write.isPending) label = "Confirm in wallet…";
  else if (busy) label = "Waiting for confirmation…";

  const error = receipt.data?.status === "reverted" ? "Transaction failed." : getFaucetErrorMessage(write.error);
  return { started, canSubmit, submit, label, message, error };
}
