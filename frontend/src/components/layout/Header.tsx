import Image from "next/image";
import Link from "next/link";
import Navigation from "./Navigation";
import ThemeToggle from "./ThemeToggle";
import WalletConnection from "../wallet/WalletConnection";

export default function Header() {
  return (
    <header>
      <Link href="/">
        <Image src="/art/bakepass.svg" alt="BakePass" width={212} height={44} className="logo" />
      </Link>
      <Navigation />
      <div className="controls">
        <ThemeToggle />
        <WalletConnection />
      </div>
    </header>
  );
}
