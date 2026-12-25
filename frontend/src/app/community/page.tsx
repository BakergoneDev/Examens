import Link from "next/link";
import PageTitle from "@/components/layout/PageTitle";
import type { Metadata } from "next";
import CommunityStats from "@/components/community/CommunityStats";

export const metadata: Metadata = { title: "Community | BakePass" };

export default function CommunityPage() {
  return (
    <div className="scene arcade">
      <PageTitle title="Community" />
      <div className="scores">
        <p>Some people are here for the bread. Others just want to beat the game.</p>
        <p>Either way, every attempt counts. Even the ones that ended with TNT.</p>
        <CommunityStats />
        <p>You can check your own progress on the <Link className="underline" href="/rewards">Rewards page</Link>.</p>
      </div>
    </div>
  );
}
