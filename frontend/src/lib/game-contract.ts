import { formatEther, isAddress, parseAbi, parseEther, zeroAddress } from "viem";

const address = process.env.NEXT_PUBLIC_GAME_ADDRESS;
export const gameAddress = address && isAddress(address) && address !== zeroAddress ? address : undefined;
export const attemptCost = parseEther("5");
export const attemptPrice = `${formatEther(attemptCost)} BAKE`;

export const gameAbi = parseAbi([
  "function token() view returns (address)",
  "function nextAttempt(address) view returns (uint256)",
  "function wins(address) view returns (uint256)",
  "function totalAttempts() view returns (uint256)",
  "function totalWins() view returns (uint256)",
  "function startAttempt()",
  "function recordWin()",
]);
