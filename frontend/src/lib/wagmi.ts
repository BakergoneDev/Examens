import { createConfig, http } from "wagmi";
import { network } from "@/lib/network";
import { anvil, baseSepolia } from "viem/chains";
import { injected } from "wagmi/connectors";

export function getWagmiConfig() {
  return createConfig({
    chains: [network],
    connectors: [injected()],
    multiInjectedProviderDiscovery: false,
    ssr: true,
    transports: {
      [baseSepolia.id]: http(),
      [anvil.id]: http(),
    },
  });
}
