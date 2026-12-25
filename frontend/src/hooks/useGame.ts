"use client";

import { useEffect, useRef } from "react";
import { isAddressEqual, TransactionReceiptNotFoundError } from "viem";
import { useConnection, useReadContracts, useWriteContract } from "wagmi";
import { bakeTokenAbi, getBakeTokenAddress, getFaucetErrorMessage } from "@/lib/bake-token";
import { attemptCost, attemptPrice, gameAbi, gameAddress } from "@/lib/game-contract";
import { network } from "@/lib/network";
import { useBakeReceipt, useCooldown } from "./useBakeToken";

export function useGame(won: boolean) {
  const { address: account, chainId, isConnected } = useConnection();
  const token = getBakeTokenAddress();
  const write = useWriteContract();
  const win = useWriteContract();
  const receipt = useBakeReceipt(write.data);
  const winReceipt = useBakeReceipt(win.data);
  const lock = useRef(false);
  const { reset } = write;
  const { reset: resetWin } = win;

  useEffect(() => {
    lock.current = false;
    reset();
    resetWin();
  }, [account, chainId, reset, resetWin]);

  const reads = useReadContracts({
    chainId: network.id,
    allowFailure: false,
    contracts: account && token && gameAddress ? [
      { address: gameAddress, abi: gameAbi, functionName: "token" },
      { address: gameAddress, abi: gameAbi, functionName: "nextAttempt", args: [account] },
      { address: gameAddress, abi: gameAbi, functionName: "wins", args: [account] },
      { address: token, abi: bakeTokenAbi, functionName: "balanceOf", args: [account] },
      { address: token, abi: bakeTokenAbi, functionName: "allowance", args: [account, gameAddress] },
    ] : [],
    query: { enabled: Boolean(isConnected && account && token && gameAddress && chainId === network.id) },
  });

  const [gameToken, next = 0n, wins, balance = 0n, allowance = 0n] = reads.data ?? [];
  const cooldown = useCooldown(next, reads.dataUpdatedAt, reads.refetch);
  const needsApproval = allowance < attemptCost;

  const started = isConnected && chainId === network.id && write.variables?.account === account &&
    write.variables?.functionName === "startAttempt" && receipt.data?.status === "success";

  const recorded = started && win.variables?.account === account && winReceipt.data?.status === "success";

  const transaction = win.isIdle ? write : win;
  const confirmation = win.isIdle ? receipt : winReceipt;
  const busy = transaction.isPending || (transaction.isSuccess && !confirmation.data);

  let message = "";
  if (!isConnected) message = "Connect wallet to play.";
  else if (chainId !== network.id) message = "Wrong network.";
  else if (!token || !gameAddress) message = "Game unavailable.";
  else if (reads.isError) message = "Could not load game data.";
  else if (!gameToken) message = "Loading…";
  else if (!isAddressEqual(gameToken, token)) message = "Wrong game token.";

  const ready = !message && !busy && !reads.isFetching;
  const canRecord = ready && started && won && !recorded;

  if (!message && cooldown) message = `Next attempt: ${new Date(Number(next) * 1000).toLocaleString()}`;
  else if (!message && balance < attemptCost) message = `You need ${attemptPrice} to play.`;

  const canSubmit = ready && !message;

  function submit(action: "start" | "win") {
    if (lock.current || !account || !gameAddress || !token) return;
    if (action === "win" ? !canRecord : !canSubmit) return;

    lock.current = true;
    const player = { account, chainId: network.id };
    const game = { ...player, address: gameAddress, abi: gameAbi };
    const options = { onSettled: () => { lock.current = false; } };

    if (action === "win") {
      win.mutate({ ...game, functionName: "recordWin" }, options);
      return;
    }

    resetWin();
    if (needsApproval) {
      write.mutate({
        ...player, address: token, abi: bakeTokenAbi,
        functionName: "approve", args: [gameAddress, attemptCost],
      }, options);
    } else {
      write.mutate({ ...game, functionName: "startAttempt" }, options);
    }
  }

  let pendingLabel = "";
  if (transaction.isPending) pendingLabel = "Confirm in wallet…";
  else if (busy) {
    pendingLabel = "Waiting for confirmation…";
    if (confirmation.fetchStatus === "paused" ||
        (confirmation.failureReason && !(confirmation.failureReason instanceof TransactionReceiptNotFoundError))) {
      pendingLabel = "Network error. Waiting for confirmation.";
    }
  }

  const startLabel = needsApproval && !message ? `Approve ${attemptPrice}` : `Start game (${attemptPrice})`;
  const label = win.isIdle && pendingLabel ? pendingLabel : startLabel;
  const winLabel = !win.isIdle && pendingLabel ? pendingLabel : "Record win";

  const error = confirmation.data?.status === "reverted"
    ? "Transaction failed."
    : getFaucetErrorMessage(transaction.error);

  return {
    started, canSubmit, submit, label, message, error,
    wins, recorded, canRecord, winLabel,
  };
}
