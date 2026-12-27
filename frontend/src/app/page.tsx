import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { attemptPrice } from "@/lib/game-contract";
import Icon from "@/components/layout/Icon";

export const metadata: Metadata = { title: "Home | BakePass" };

export default function HomePage() {
  return (
    <section className="hero scene">
      <div className="intro">
        <h1><Image src="/art/bakepass.svg" width={636} height={132} alt="BakePass" /></h1>
        <p className="tagline">Bread, BAKE and Play.</p>
      </div>
      <Link className="button" href="/bakery">
        <Icon name="loaf" className="loaf" />Enter Bakery
      </Link>
      <p className="note">Play Bread Catcher once every 24 hours for {attemptPrice}.</p>
    </section>
  );
}
