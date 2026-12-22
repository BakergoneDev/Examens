"use client";

import { useState } from "react";
import { usePassDetails } from "@/hooks/useGoldenBreadPass";

type Props = {
  supply: bigint;
  ready: boolean;
  redeem: (id: bigint) => void;
};

export default function BakeryRedemption({ supply, ready, redeem }: Props) {
  const [value, setValue] = useState("");
  const id = /^\d+$/.test(value) ? BigInt(value) : 0n;
  const valid = id > 0n && id <= supply;
  const pass = usePassDetails(valid ? id : 0n);

  return (
    <section className="space-y-3 py-4">
      <h2 className="text-xl font-bold">Bakery redemption</h2>

      <label className="block" htmlFor="pass-id">Pass ID</label>
      <input
        id="pass-id"
        inputMode="numeric"
        className="rounded border px-3 py-2"
        value={value}
        disabled={!ready}
        onChange={event => setValue(event.target.value)}
      />

      {value && (!valid || pass.invalidPass) && <p>Invalid pass ID.</p>}
      {valid && pass.loading && <p>Checking pass…</p>}
      {valid && pass.error && !pass.invalidPass && <p role="alert">Could not verify pass. Try again.</p>}

      {valid && pass.owner && !pass.error && (
        <div className="space-y-2">
          <p className="break-all">Owner: {pass.owner}</p>
          <p>Status: {pass.redeemed ? "Redeemed" : "Unused"}</p>

          <button type="button" className="button"
            disabled={!ready || pass.loading || pass.redeemed !== false}
            onClick={() => redeem(id)}>
            Redeem pass
          </button>
        </div>
      )}
    </section>
  );
}
