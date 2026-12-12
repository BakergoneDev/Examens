"use client";

import { useBakeToken } from "@/hooks/useBakeToken";
import TokenBalance from "@/components/token/TokenBalance";

export default function Faucet() {
  const token = useBakeToken();

  return (
    <section aria-label="BAKE faucet" className="space-y-3 py-6 text-sm">
      <div aria-live="polite" className="space-y-2">
        {!token.connected && <p>Connect wallet to claim BAKE.</p>}
        {token.connected && !token.configured && <p>Faucet unavailable.</p>}
        {token.enabled && token.loading && <p>Loading…</p>}
        {token.enabled && !token.readError && token.balance !== undefined && <TokenBalance balance={token.balance} />}
        {token.enabled && token.lowReserve && <p>Faucet reserve is too low.</p>}
        {token.enabled && token.nextClaim !== undefined && (
          <p>Next claim: {new Date(Number(token.nextClaim) * 1000).toLocaleString()}</p>
        )}
        {token.confirmed && <p>5 BAKE claimed.</p>}
      </div>
      <button type="button" className="button" disabled={!token.canClaim} onClick={token.claim}>
        {token.confirming ? "Confirm in wallet…" : token.busy ? "Claiming…" : "Claim 5 BAKE"}
      </button>
      <p>5 BAKE every 24 hours. Network fees apply.</p>
      {token.readError && <p role="alert">Could not load token data.</p>}
      {token.error && <p role="alert">{token.error}</p>}
    </section>
  );
}
