"use client";

import Icon from "@/components/layout/Icon";
import { useCommunityStats } from "@/hooks/useCommunityStats";

export default function CommunityStats() {
  const { stats, error } = useCommunityStats();

  if (error) return <p role="alert">{error}</p>;
  if (!stats) return <p role="status">Loading community stats…</p>;

  return (
    <dl className="scoreboard">
      <dt><Icon name="gamepad" />Official attempts</dt><dd>{stats.attempts.toString()}</dd>
      <dt><Icon name="trophy" />Recorded wins</dt><dd>{stats.wins.toString()}</dd>
      <dt><Icon name="gift" />Passes claimed</dt><dd>{stats.claimed.toString()}</dd>
      <dt><Icon name="loaf" />Passes remaining</dt><dd>{stats.remaining.toString()}</dd>
    </dl>
  );
}
