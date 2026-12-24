import type { Metadata } from "next";
import { formatEther } from "viem";
import FAQ from "@/components/token/FAQ";
import { getBakeTokenAddress } from "@/lib/bake-token";
import { attemptCost, gameAddress } from "@/lib/game-contract";
import { passAddress } from "@/lib/golden-bread-pass";
import { network } from "@/lib/network";

export const metadata: Metadata = { title: "Token | BakePass" };

const contracts = [
  { name: "BakePass Token", address: getBakeTokenAddress() },
  { name: "Game", address: gameAddress },
  { name: "Golden Bread Pass", address: passAddress },
];

const explorer = network.blockExplorers?.default.url;

export default function TokenPage() {
  return (
    <div className="space-y-6 py-6">
      <h1 className="text-2xl font-bold">Meet BAKE</h1>
      <p>BAKE is the token used to play Bread Catcher. Starting a game burns {formatEther(attemptCost)} BAKE.</p>

      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
        <dt>Name</dt><dd>BakePass Token</dd>
        <dt>Symbol</dt><dd>BAKE</dd>
        <dt>Standard</dt><dd>ERC-20</dd>
        <dt>Maximum supply</dt><dd>1,000,000 BAKE</dd>
        <dt>Faucet</dt><dd>5 BAKE every 24 hours</dd>
        <dt>Official attempt</dt><dd>One per wallet every 24 hours</dd>
      </dl>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">Smart contracts</h2>
        <p>Network: {network.name}</p>
        <dl className="space-y-2">
          {contracts.map(({ name, address }) => (
            <div key={name}>
              <dt className="font-semibold">{name}</dt>
              <dd className="break-all">
                {address && explorer ? (
                  <a className="underline" href={`${explorer}/address/${address}`}>{address}</a>
                ) : (
                  address ?? "Not configured"
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <FAQ />
    </div>
  );
}
