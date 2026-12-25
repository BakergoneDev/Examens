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

  const address = connection.address;
  const icon = <Icon name="wallet" />;

  return (
    <section aria-label="Wallet" className="wallet">
      {connection.isConnected && address ? (
        <details>
          <summary className="button">
            {icon}{address.slice(0, 6)}…{address.slice(-4)}
          </summary>
          <div className="panel space-y-2">
            <p aria-label="Connected wallet" className="break-all">{address}</p>
            <p>{wrongNetwork ? "Wrong network." : network.name}</p>
            <button type="button" className="button" disabled={busy} onClick={disconnectWallet}>
              {disconnect.isPending ? "Disconnecting…" : "Disconnect"}
            </button>
          </div>
        </details>
      ) : (
        <button type="button" className="button" disabled={busy || connection.isReconnecting} onClick={connectWallet}>
          {icon}
          {connection.isReconnecting ? "Reconnecting wallet…" : connect.isPending ? "Connecting…" : "Connect wallet"}
        </button>
      )}
      {wrongNetwork && (
        <button type="button" className="button" disabled={busy} onClick={switchNetwork}>
          {switchChain.isPending ? "Check your wallet…" : `Switch to ${network.name}`}
        </button>
      )}
      {error && <p role="alert">{getWalletErrorMessage(error, network.name)}</p>}
    </section>
  );
}
