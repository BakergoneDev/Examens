import type { Metadata } from "next";
import Faucet from "@/components/token/Faucet";

export const metadata: Metadata = { title: "Bakery | BakePass" };

export default function BakeryPage() {
  return <Faucet />;
}
