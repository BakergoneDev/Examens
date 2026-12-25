import PageTitle from "@/components/layout/PageTitle";
import type { Metadata } from "next";
import BreadCatcher from "@/components/game/BreadCatcher";
import Faucet from "@/components/token/Faucet";

export const metadata: Metadata = { title: "Bakery | BakePass" };

export default function BakeryPage() {
  return (
    <div className="scene arcade bakery">
      <PageTitle title="Bakery" />
      <p className="subtitle">Claim BAKE and play Bread Catcher.</p>
      <BreadCatcher faucet={<Faucet />} />
    </div>
  );
}
