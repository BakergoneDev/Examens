import { BaseError, isAddress, parseAbi, zeroAddress } from "viem";
import type { MutationStatus } from "@tanstack/react-query";

export const bakeTokenAbi = parseAbi([
  "function balanceOf(address) view returns (uint256)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function nextFaucetClaim(address) view returns (uint256)",
  "function claimFaucet()",
  "error FaucetCooldown(uint256 availableAt)",
]);

export function getBakeTokenAddress(value = process.env.NEXT_PUBLIC_BAKE_TOKEN_ADDRESS) {
  if (value && isAddress(value) && value !== zeroAddress) return value;
}

export function getFaucetAction(
  eligible: boolean, write: MutationStatus, receipt?: "success" | "reverted",
) {
  const busy = write === "pending" || (write === "success" && !receipt);
  return {
    busy,
    canClaim: eligible && !busy,
    error: receipt === "reverted" ? "Transaction failed." : undefined,
  };
}

export function getFaucetErrorMessage(error: unknown) {
  if (!error) return;
  const cause = error instanceof BaseError ? error.walk() : error;
  if (cause && typeof cause === "object" && "code" in cause) {
    if (cause.code === 4001) return "Request rejected.";
    if (cause.code === 4900 || cause.code === 4901) return "Wallet disconnected. Check your network.";
  }
  return "Transaction failed.";
}
