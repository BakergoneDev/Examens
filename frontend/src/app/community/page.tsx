import PageTitle from "@/components/layout/PageTitle";
import type { Metadata } from "next";
import CommunityStats from "@/components/community/CommunityStats";

export const metadata: Metadata = { title: "Community | BakePass" };

export default function CommunityPage() {
  return (
    <div className="scene arcade community">
      <PageTitle title="Community" />
      <div className="scores">
        <CommunityStats />

        <section className="story">
          <h2>The story</h2>
          <p>For 13 years, baking was my everyday life. Then I decided to learn how to code.</p>
          <p>When it was time to build something of my own, I ended up back in the bakery.</p>
          <p>A traditional bakery gives you a stamp card. Mine makes you dodge explosives for 60 seconds.</p>
          <p>Seemed like a good idea at the time.</p>
        </section>
      </div>
    </div>
  );
}
