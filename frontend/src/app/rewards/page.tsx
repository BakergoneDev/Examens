import type { Metadata } from "next";
import GoldenBreadPass from "@/components/rewards/GoldenBreadPass";

export const metadata: Metadata = { title: "Rewards | BakePass" };

export default function RewardsPage() {
  return (
    <div className="space-y-6 py-6">
      <h1 className="text-2xl font-bold">Rewards</h1>
      <GoldenBreadPass />
    </div>
  );
}
