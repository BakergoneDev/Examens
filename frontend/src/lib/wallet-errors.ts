import { BaseError } from "viem";

export function getWalletErrorMessage(error: unknown, networkName = "Base Sepolia"): string {
  const cause = error instanceof BaseError ? error.walk() : error;

  if (typeof cause === "object" && cause !== null) {
    if ("name" in cause && cause.name === "ProviderNotFoundError") {
      return "No browser wallet was found. Open BakePass in a wallet browser or install a browser wallet such as MetaMask, then reload the page.";
    }

    if ("code" in cause) {
      switch (cause.code) {
        case 4001:
          return "The request was rejected in your wallet. You can try again.";
        case -32002:
          return "A request is already waiting in your wallet. Open your wallet to finish or reject it.";
        case 4900:
        case 4901:
          return "Your wallet is disconnected from the network. Check its connection and try again.";
        case 4902:
          return `Add ${networkName} in your wallet, then try switching networks again.`;
      }
    }
  }

  return "The wallet request failed. Check your wallet and try again.";
}
