"use client";

import Image from "next/image";
import WinProgress from "./WinProgress";
import { useGoldenBreadPass, usePassDetails } from "@/hooks/useGoldenBreadPass";
import BakeryRedemption from "./BakeryRedemption";

export default function GoldenBreadPass() {
  const pass = useGoldenBreadPass();
  const details = usePassDetails(pass.message ? 0n : pass.tokenId);

  return (
    <section className="counter panel">
      <div className="pass">
        <Image src="/art/crowned-bread.png" unoptimized width={309} height={255} alt="" />
        <h2>Golden<br />Bread Pass</h2>
      </div>
      <div className="reward min-w-0 space-y-2">
        {pass.requiredWins !== undefined && <p>Win {pass.requiredWins.toString()} games to claim your pass.</p>}
        <p>One per wallet. <span className="whitespace-nowrap">Non-transferable.</span> Redeemable once.</p>
        <small>Testnet only. No actual bread.</small>

        {pass.message ? (
          <p>{pass.message}</p>
        ) : (
          <div className="space-y-3" aria-live="polite">
            <WinProgress wins={pass.wins} required={pass.requiredWins} />
            <p className="flex justify-between">Passes remaining <span>{(pass.supply - pass.claimed).toString()}</span></p>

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
      </div>
    </section>
  );
}
