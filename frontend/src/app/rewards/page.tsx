import PageTitle from "@/components/layout/PageTitle";
import type { Metadata } from "next";
import GoldenBreadPass from "@/components/rewards/GoldenBreadPass";

export const metadata: Metadata = { title: "Rewards | BakePass" };

export default function RewardsPage() {
  return (
    <div className="scene arcade">
      <PageTitle title="Rewards" />
      <GoldenBreadPass />
    </div>
  );
}
