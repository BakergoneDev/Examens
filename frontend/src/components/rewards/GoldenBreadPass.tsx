"use client";

import { useGoldenBreadPass, usePassDetails } from "@/hooks/useGoldenBreadPass";
import BakeryRedemption from "./BakeryRedemption";

export default function GoldenBreadPass() {
  const pass = useGoldenBreadPass();
  const details = usePassDetails(pass.message ? 0n : pass.tokenId);

  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold">Golden Bread Pass</h2>
      {pass.requiredWins !== undefined && <p>Win {pass.requiredWins.toString()} games to claim your pass.</p>}
      <p>One per wallet. Non-transferable. Redeemable once.</p>
      <p>Testnet only. No actual bread.</p>

      {pass.message ? (
        <p>{pass.message}</p>
      ) : (
        <div className="space-y-3" aria-live="polite">
          <p>Wins: {pass.wins.toString()} / {pass.requiredWins?.toString()}</p>
          <p>Passes remaining: {(pass.supply - pass.claimed).toString()}</p>

          {pass.tokenId > 0n ? (
            <div className="space-y-2">
              <p>Your pass: #{pass.tokenId.toString()}</p>
              {details.loading && <p>Loading…</p>}
              {details.error && <p role="alert">Could not verify pass.</p>}
              {details.owner && !details.error && (
                <>
                  <p className="break-all">Owner: {details.owner}</p>
                  <p>Status: {details.redeemed ? "Redeemed" : "Unused"}</p>
                </>
              )}
              <button type="button" className="button" disabled={details.loading}
                onClick={() => details.refresh()}>
                Refresh status
              </button>
            </div>
          ) : pass.claimed === pass.supply ? (
            <p>All passes have been claimed.</p>
          ) : (
            <button type="button" className="button"
              disabled={!pass.canClaim} onClick={() => pass.submit("claim")}>
              Claim Golden Bread Pass
            </button>
          )}

          {pass.isBakery && (
            <BakeryRedemption supply={pass.supply}
              ready={pass.ready} redeem={id => pass.submit("redeem", id)} />
          )}

          {pass.pending && <p>{pass.pending}</p>}
          {pass.error && <p role="alert">{pass.error}</p>}
        </div>
      )}
    </section>
  );
}
