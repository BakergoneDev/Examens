"use client";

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

  return (
    <section aria-label="Wallet" className="min-w-0 max-w-full justify-self-end space-y-2 text-right sm:max-w-md">
      {(connection.isConnected || connection.isReconnecting) && (
        <div aria-live="polite" className="space-y-1 text-sm">
          {connection.isConnected ? (
            <>
              <p aria-label="Connected wallet" className="break-all font-mono text-xs">{connection.address}</p>
              <p>{wrongNetwork ? "Wrong network." : network.name}</p>
            </>
          ) : (
            <p>Reconnecting wallet…</p>
          )}
        </div>
      )}
      <div className="flex flex-wrap justify-end gap-2">
        {connection.isConnected ? (
          <>
            {wrongNetwork && (
              <button type="button" className="button" disabled={busy} onClick={switchNetwork}>
                {switchChain.isPending ? "Check your wallet…" : `Switch to ${network.name}`}
              </button>
            )}
            <button type="button" className="button" disabled={busy} onClick={disconnectWallet}>
              {disconnect.isPending ? "Disconnecting…" : "Disconnect"}
            </button>
          </>
        ) : (
          <button type="button" className="button" disabled={busy || connection.isReconnecting} onClick={connectWallet}>
            {connect.isPending ? "Connecting…" : "Connect wallet"}
          </button>
        )}
      </div>
      {error && <p role="alert" className="text-sm">{getWalletErrorMessage(error, network.name)}</p>}
    </section>
  );
}
