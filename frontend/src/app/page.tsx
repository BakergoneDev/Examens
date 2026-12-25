import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { attemptPrice } from "@/lib/game-contract";
import Icon from "@/components/layout/Icon";

export const metadata: Metadata = { title: "Home | BakePass" };

export default function HomePage() {
  return (
    <>
      <section className="hero scene">
        <div className="intro">
          <h1><Image src="/art/bakepass.svg" width={636} height={132} alt="BakePass" /></h1>
          <p className="tagline">Bread, BAKE and Play.</p>
        </div>
        <div className="actions">
          <Link className="button" href="/bakery">
            <Icon name="loaf" className="loaf" />Enter Bakery
          </Link>
          <Link className="button secondary" href="/roadmap"><Icon name="map" />Read Roadmap</Link>
        </div>
        <p className="note">Play Bread Catcher once every 24 hours for {attemptPrice}.</p>
      </section>

      <div className="steps">
        <Link href="/bakery"><Icon name="coins" />Claim BAKE</Link>
        <Link href="/bakery"><Icon name="gamepad" />Play once a day</Link>
        <Link href="/rewards"><Icon name="gift" />Earn rewards</Link>
      </div>

      <section className="story">
        <h2>The story</h2>
        <p>For 13 years, baking was my everyday life. Then I decided to learn how to code.</p>
        <p>When it was time to build something of my own, I ended up back in the bakery.</p>
        <p>A traditional bakery gives you a stamp card. Mine makes you dodge explosives for 60 seconds.</p>
        <p>Seemed like a good idea at the time.</p>
      </section>
    </>
  );
}
