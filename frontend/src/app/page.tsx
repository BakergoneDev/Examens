import type { Metadata } from "next";
import Link from "next/link";
import { duration, targetScore } from "@/lib/game";

export const metadata: Metadata = { title: "Home | BakePass" };

export default function HomePage() {
  return (
    <div className="space-y-6 py-6">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold">BakePass</h1>
        <p>Bread, BAKE, and Play.</p>
        <div className="flex flex-wrap gap-3">
          <Link className="button" href="/bakery">Enter Bakery</Link>
          <Link className="button" href="/roadmap">Read Roadmap</Link>
        </div>
        <p>Play Bread Catcher once every 24 hours for 5 BAKE.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">The story</h2>
        <p>After 13 years of working as a baker, I somehow ended up writing code about bread.</p>
        <p>
          BakePass started with a simple question. What if you could play a game
          instead of collecting stamps on a loyalty card?
        </p>
        <p>Catch bread, dodge TNT and earn your Golden Bread Pass.</p>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        <div>
          <Link className="font-bold underline" href="/bakery">Claim BAKE</Link>
          <p>Get your daily BAKE from the faucet.</p>
        </div>
        <div>
          <Link className="font-bold underline" href="/bakery">Play once a day</Link>
          <p>Catch at least {targetScore} loaves and survive {duration} seconds.</p>
        </div>
        <div>
          <Link className="font-bold underline" href="/rewards">Earn rewards</Link>
          <p>Record 10 wins to claim your Golden Bread Pass while supplies last.</p>
        </div>
      </div>
    </div>
  );
}
