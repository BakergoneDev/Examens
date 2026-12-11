import Link from "next/link";
import Navigation from "./Navigation";
import WalletConnection from "../wallet/WalletConnection";

export default function Header() {
  return (
    <header className="border-b border-neutral-200">
      <div className="mx-auto max-w-6xl px-4 pb-2 sm:px-6">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 py-3">
          <Link href="/" className="inline-flex min-h-10 items-center text-lg font-semibold">BakePass</Link>
          <WalletConnection />
        </div>
        <Navigation />
      </div>
    </header>
  );
}
