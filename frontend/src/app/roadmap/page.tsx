import PageTitle from "@/components/layout/PageTitle";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Roadmap | BakePass" };

export default function RoadmapPage() {
  return (
    <div className="scene arcade">
      <PageTitle title="Roadmap" />
      <div className="noticeboard">
        <section>
          <h2>Completed</h2>
          <ul>
            <li>BAKE Token</li>
            <li>Bread Catcher</li>
            <li>Golden Bread Pass</li>
          </ul>
        </section>
        <section>
          <h2>Base Sepolia</h2>
          <ul>
            <li>Contracts deployed and verified</li>
          </ul>
        </section>
        <section>
          <h2>Future ideas</h2>
          <ul>
            <li>Seasonal challenges</li>
            <li>New mini-games</li>
            <li>Bakery partnerships</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
