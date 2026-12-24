import type { Metadata } from "next";

export const metadata: Metadata = { title: "Roadmap | BakePass" };

export default function RoadmapPage() {
  return (
    <div className="space-y-6 py-6">
      <h1 className="text-2xl font-bold">Roadmap</h1>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">Completed</h2>
        <h3 className="font-semibold">Sprint 1 – Foundation</h3>
        <ul className="list-disc pl-5">
          <li>BAKE token and faucet</li>
          <li>Daily game attempts</li>
          <li>Bread Catcher</li>
        </ul>
        <h3 className="font-semibold">Sprint 2 – Rewards</h3>
        <ul className="list-disc pl-5">
          <li>Win tracking</li>
          <li>Golden Bread Pass</li>
          <li>Bakery redemption</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">In progress</h2>
        <h3 className="font-semibold">Sprint 3 – Website &amp; QA</h3>
        <ul className="list-disc pl-5">
          <li>Website content and design</li>
          <li>Testing</li>
          <li>Deployment and final presentation</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">Future ideas</h2>
        <p>Just ideas for now. No promises.</p>
        <ul className="list-disc pl-5">
          <li>Seasonal bakery challenges.</li>
          <li>Collectible bread-themed NFTs.</li>
          <li>Loyalty rewards at participating bakeries.</li>
        </ul>
      </section>
    </div>
  );
}
