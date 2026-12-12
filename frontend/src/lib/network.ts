import { anvil, baseSepolia } from "viem/chains";

export function getNetwork(chainId = process.env.NEXT_PUBLIC_CHAIN_ID) {
  if (!chainId || chainId === String(baseSepolia.id)) return baseSepolia;
  if (chainId === String(anvil.id)) return anvil;
  throw new Error("NEXT_PUBLIC_CHAIN_ID must be 84532 or 31337.");
}

export const network = getNetwork();
