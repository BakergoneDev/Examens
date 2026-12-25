import PageTitle from "@/components/layout/PageTitle";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Roadmap | BakePass" };

export default function RoadmapPage() {
  return (
    <div className="scene arcade">
      <PageTitle title="Roadmap" />
      <div className="noticeboard">
        <section>
          <h2>Phase 1 – Opening the Bakery</h2>
          <h3>Completed</h3>
          <ul>
            <li>BAKE token</li>
            <li>Daily BAKE faucet</li>
            <li>Bread Catcher</li>
            <li>Golden Bread Pass</li>
            <li>Community statistics</li>
          </ul>
        </section>
        <section>
          <h2>Phase 2 – Fresh out of the Oven</h2>
          <h3>In progress</h3>
          <ul>
            <li>New pixel art experience</li>
            <li>Mobile gameplay improvements</li>
            <li>Public testnet launch</li>
          </ul>
        </section>
        <section>
          <h2>Phase 3 – What&apos;s Baking Next?</h2>
          <h3>Future ideas</h3>
          <ul>
            <li>Seasonal game challenges</li>
            <li>New bakery mini-games</li>
            <li>Limited edition bread collectibles</li>
            <li>Real-world bakery partnerships</li>
          </ul>
          <p>Just ideas for now. No promises.</p>
        </section>
      </div>
    </div>
  );
}
