"use client";

import { useEffect, useRef } from "react";
import { ContractFunctionRevertedError, isAddressEqual, TransactionReceiptNotFoundError } from "viem";
import { useConnection, useReadContract, useReadContracts, useWriteContract } from "wagmi";
import { getFaucetErrorMessage } from "@/lib/bake-token";
import { gameAbi, gameAddress } from "@/lib/game-contract";
import { passAbi, passAddress } from "@/lib/golden-bread-pass";
import { network } from "@/lib/network";
import { useBakeReceipt } from "./useBakeToken";

export function useRequiredWins() {
  return useReadContract({
    address: passAddress,
    abi: passAbi,
    functionName: "REQUIRED_WINS",
    chainId: network.id,
    query: { enabled: Boolean(passAddress), staleTime: Infinity },
  });
}

export function usePassDetails(tokenId: bigint) {
  const reads = useReadContracts({
    chainId: network.id,
    allowFailure: false,
    contracts: passAddress && tokenId > 0n ? [
      { address: passAddress, abi: passAbi, functionName: "ownerOf", args: [tokenId] },
      { address: passAddress, abi: passAbi, functionName: "redeemed", args: [tokenId] },
    ] : [],
    query: { enabled: Boolean(passAddress && tokenId > 0n) },
  });

  const [owner, redeemed] = reads.data ?? [];
  const cause = reads.error?.cause;
  const invalidPass = cause instanceof ContractFunctionRevertedError &&
    cause.data?.errorName === "ERC721NonexistentToken";

  return {
    owner,
    redeemed,
    loading: reads.isFetching,
    error: reads.isError || reads.fetchStatus === "paused",
    invalidPass,
    refresh: reads.refetch,
  };
}

export function useGoldenBreadPass() {
  const { address: account, chainId, isConnected } = useConnection();
  const { data: requiredWins, isError } = useRequiredWins();
  const write = useWriteContract();
  const receipt = useBakeReceipt(write.data);
  const lock = useRef(false);
  const { reset } = write;

  useEffect(() => {
    lock.current = false;
    reset();
  }, [account, chainId, reset]);

  const enabled = Boolean(
    isConnected && account && passAddress && gameAddress && chainId === network.id
  );

  const reads = useReadContracts({
    chainId: network.id,
    allowFailure: false,
    contracts: account && passAddress && gameAddress ? [
      { address: gameAddress, abi: gameAbi, functionName: "wins", args: [account] },
      { address: passAddress, abi: passAbi, functionName: "passOf", args: [account] },
      { address: passAddress, abi: passAbi, functionName: "totalClaimed" },
      { address: passAddress, abi: passAbi, functionName: "MAX_SUPPLY" },
      { address: passAddress, abi: passAbi, functionName: "bakery" },
      { address: passAddress, abi: passAbi, functionName: "game" },
    ] : [],
    query: { enabled },
  });

  const [wins = 0n, tokenId = 0n, claimed = 0n, supply = 0n, bakery, game] = reads.data ?? [];

  let message = "";
  if (!isConnected) message = "Connect wallet to check your progress.";
  else if (chainId !== network.id) message = "Wrong network.";
  else if (!passAddress || !gameAddress) message = "Rewards unavailable.";
  else if (reads.isError || isError) message = "Could not load rewards.";
  else if (!game || requiredWins === undefined) message = "Loading…";
  else if (!isAddressEqual(game, gameAddress)) message = "Wrong game contract.";

  const busy = write.isPending || (write.isSuccess && !receipt.data);
  const ready = !message && !busy && !reads.isFetching;
  const isBakery = Boolean(account && bakery && isAddressEqual(account, bakery));
  const canClaim = ready && requiredWins !== undefined &&
    wins >= requiredWins && tokenId === 0n && claimed < supply;

  function submit(action: "claim" | "redeem", id = 0n) {
    if (!ready || lock.current || !account || !passAddress) return;
    if (action === "claim" && !canClaim) return;
    if (action === "redeem" && (!isBakery || id < 1n || id > supply)) return;

    lock.current = true;
    const contract = { account, chainId: network.id, address: passAddress, abi: passAbi };
    const options = { onSettled: () => { lock.current = false; } };

    if (action === "claim") {
      write.mutate({ ...contract, functionName: "claimPass" }, options);
    } else {
      write.mutate({ ...contract, functionName: "redeem", args: [id] }, options);
    }
  }

  let pending = "";
  if (write.isPending) {
    pending = "Confirm in wallet…";
  } else if (busy) {
    pending = "Waiting for confirmation…";
    if (receipt.fetchStatus === "paused" ||
        (receipt.failureReason && !(receipt.failureReason instanceof TransactionReceiptNotFoundError))) {
      pending = "Network error. Waiting for confirmation.";
    }
  }

  const error = receipt.data?.status === "reverted"
    ? "Transaction failed."
    : getFaucetErrorMessage(write.error);

  return {
    wins, requiredWins, tokenId, claimed, supply, isBakery,
    canClaim, submit, ready, message, pending, error,
  };
}
