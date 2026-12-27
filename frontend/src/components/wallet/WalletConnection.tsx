"use client";

import Icon from "@/components/layout/Icon";
import { useRef } from "react";
import { useConnect, useConnection, useDisconnect, useSwitchChain } from "wagmi";
import { network } from "@/lib/network";
import { getWalletErrorMessage } from "@/lib/wallet-errors";

export default function WalletConnection() {
  const connection = useConnection();
  const connect = useConnect();
  const disconnect = useDisconnect();
  const switchChain = useSwitchChain();
  const requestPending = useRef(false);
  const busy = connect.isPending || disconnect.isPending || switchChain.isPending;
  const wrongNetwork = connection.isConnected && connection.chainId !== network.id;
  const error = connection.isConnected
    ? disconnect.error || (wrongNetwork ? switchChain.error : null)
    : connect.error;

  function connectWallet() {
    if (requestPending.current || !connect.connectors[0]) return;
    requestPending.current = true;
    switchChain.reset();
    disconnect.reset();
    connect.mutate(
      { connector: connect.connectors[0] },
      { onSettled: () => { requestPending.current = false; } },
    );
  }

  function disconnectWallet() {
    if (requestPending.current) return;
    requestPending.current = true;
    connect.reset();
    switchChain.reset();
    disconnect.mutate(undefined, {
      onSettled: () => { requestPending.current = false; },
    });
  }

  function switchNetwork() {
    if (requestPending.current) return;
    requestPending.current = true;
    disconnect.reset();
    switchChain.mutate(
      { chainId: network.id },
      { onSettled: () => { requestPending.current = false; } },
    );
  }

  let label = connection.isConnected ? "Disconnect Wallet" : "Connect Wallet";
  if (connection.isReconnecting) label = "Reconnecting wallet…";
  else if (connect.isPending) label = "Connecting…";
  else if (disconnect.isPending) label = "Disconnecting…";

  return (
    <section aria-label="Wallet" className="wallet">
      <button
        type="button"
        className="button"
        disabled={busy || connection.isReconnecting}
        onClick={connection.isConnected ? disconnectWallet : connectWallet}
      >
        <Icon name="wallet" />
        {label}
      </button>
      {wrongNetwork && (
        <button type="button" className="button" disabled={busy} onClick={switchNetwork}>
          {switchChain.isPending ? "Check your wallet…" : `Switch to ${network.name}`}
        </button>
      )}
      {error && <p role="alert">{getWalletErrorMessage(error, network.name)}</p>}
    </section>
  );
}
