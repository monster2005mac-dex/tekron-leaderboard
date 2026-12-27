"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useLiveLeaderboard } from "@/hooks/useLiveLeaderboard";
import { ConnectionPill } from "@/components/tekron/ConnectionPill";
import { LeaderboardTable } from "@/components/tekron/LeaderboardTable";
import { EVENT_LABELS, EVENT_SLUGS, type EventSlug } from "@/lib/tekron/types";

export default function EventDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug as EventSlug;
  const valid = EVENT_SLUGS.includes(slug);
  const { rows, status } = useLiveLeaderboard(valid ? slug : undefined);

  if (!valid) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-300">
        Unknown event. <Link href="/" className="ml-2 text-purple-400 underline">Back home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <div className="mx-auto max-w-5xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link href="/" className="text-xs font-semibold text-purple-400 hover:underline">&larr; All Competitions</Link>
            <h1 className="text-3xl font-extrabold mt-1">{EVENT_LABELS[slug]}</h1>
          </div>
          <ConnectionPill status={status} />
        </div>
        <LeaderboardTable eventSlug={slug} rows={rows} />
      </div>
    </div>
  );
}
