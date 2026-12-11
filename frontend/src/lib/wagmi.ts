import { createConfig, http } from "wagmi";
import { baseSepolia } from "wagmi/chains";
import { injected } from "wagmi/connectors";

export function getWagmiConfig() {
  return createConfig({
    chains: [baseSepolia],
    connectors: [injected()],
    multiInjectedProviderDiscovery: false,
    ssr: true,
    transports: {
      [baseSepolia.id]: http(),
    },
  });
}
