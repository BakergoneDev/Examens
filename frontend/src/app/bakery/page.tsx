import type { Metadata } from "next";
import BreadCatcher from "@/components/game/BreadCatcher";
import Faucet from "@/components/token/Faucet";

export const metadata: Metadata = { title: "Bakery | BakePass" };

export default function BakeryPage() {
  return (
    <div className="space-y-6 py-6">
      <h1 className="text-2xl font-bold">Bakery</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold">BAKE Faucet</h2>
          <Faucet />
        </div>
        {process.env.NODE_ENV === "development" && <BreadCatcher />}
      </div>
    </div>
  );
}
