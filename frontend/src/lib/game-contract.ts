import { isAddress, parseAbi, parseEther, zeroAddress } from "viem";

const address = process.env.NEXT_PUBLIC_GAME_ADDRESS;
export const gameAddress = address && isAddress(address) && address !== zeroAddress ? address : undefined;
export const attemptCost = parseEther("5");

export const gameAbi = parseAbi([
  "function token() view returns (address)",
  "function nextAttempt(address) view returns (uint256)",
  "function startAttempt()",
]);
