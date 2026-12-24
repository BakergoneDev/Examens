import { useReadContracts } from "wagmi";
import { gameAbi, gameAddress } from "@/lib/game-contract";
import { passAbi, passAddress } from "@/lib/golden-bread-pass";
import { network } from "@/lib/network";

export function useCommunityStats() {
  const reads = useReadContracts({
    chainId: network.id,
    allowFailure: false,
    contracts: gameAddress && passAddress ? [
      { address: gameAddress, abi: gameAbi, functionName: "totalAttempts" },
      { address: gameAddress, abi: gameAbi, functionName: "totalWins" },
      { address: passAddress, abi: passAbi, functionName: "totalClaimed" },
      { address: passAddress, abi: passAbi, functionName: "MAX_SUPPLY" },
    ] : [],
    query: { enabled: Boolean(gameAddress && passAddress) },
  });

  if (!gameAddress || !passAddress) return { error: "Community stats unavailable." };
  if (reads.isError || reads.fetchStatus === "paused") {
    return { error: "Could not load community stats." };
  }
  if (!reads.data?.length) return {};

  const [attempts, wins, claimed, supply] = reads.data;
  return { stats: { attempts, wins, claimed, remaining: supply - claimed } };
}
