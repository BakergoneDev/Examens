import PageTitle from "@/components/layout/PageTitle";
import Icon from "@/components/layout/Icon";
import type { Metadata } from "next";
import FAQ from "@/components/token/FAQ";
import { getBakeTokenAddress } from "@/lib/bake-token";
import { attemptPrice, gameAddress } from "@/lib/game-contract";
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
    <>
      <div className="scene arcade">
        <PageTitle title="Token" />
        <div className="book">
          <section>
            <h2><Icon name="coins" />Meet BAKE</h2>
            <p>BAKE is the token used to play Bread Catcher. Starting a game burns {attemptPrice}.</p>

            <dl className="recipe">
              <dt>Name</dt><dd>BakePass Token</dd>
              <dt>Symbol</dt><dd>BAKE</dd>
              <dt>Standard</dt><dd>ERC-20</dd>
              <dt>Maximum supply</dt><dd>1,000,000 BAKE</dd>
              <dt>Faucet</dt><dd>5 BAKE every 24 hours</dd>
              <dt>Official attempt</dt><dd>One per wallet every 24 hours</dd>
            </dl>
          </section>
          <section>
            <h2><Icon name="map" />Smart contracts</h2>
            <p>Network: {network.name}</p>
            <dl className="mt-4 space-y-4">
              {contracts.map(({ name, address }) => (
                <div key={name}>
                  <dt>{name}</dt>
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
        </div>
      </div>
      <FAQ />
    </>
  );
}
