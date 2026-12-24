"use client";

import { useCommunityStats } from "@/hooks/useCommunityStats";

export default function CommunityStats() {
  const { stats, error } = useCommunityStats();

  if (error) return <p role="alert">{error}</p>;
  if (!stats) return <p role="status">Loading community stats…</p>;

  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
      <dt>Official attempts</dt><dd>{stats.attempts.toString()}</dd>
      <dt>Recorded wins</dt><dd>{stats.wins.toString()}</dd>
      <dt>Passes claimed</dt><dd>{stats.claimed.toString()}</dd>
      <dt>Passes remaining</dt><dd>{stats.remaining.toString()}</dd>
    </dl>
  );
}
