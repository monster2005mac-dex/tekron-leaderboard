"use client";

import Link from "next/link";
import { useLiveLeaderboard } from "@/hooks/useLiveLeaderboard";
import { ConnectionPill } from "@/components/tekron/ConnectionPill";
import { LeaderboardTable } from "@/components/tekron/LeaderboardTable";
import { EVENT_LABELS, EVENT_SLUGS } from "@/lib/tekron/types";

export default function MasterLeaderboardHome() {
  const { rows, configs, status } = useLiveLeaderboard();
  const announcements = configs.map((c) => c.announcement).filter(Boolean);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-purple-900/50 bg-slate-900/90 px-6 py-4">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-purple-400">
              Tekron 3.0 &bull; Live Public Hub (Zero PII)
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">All Competitions Live Leaderboard</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ConnectionPill status={status} />
            <Link href="/tv" className="rounded-lg bg-purple-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-purple-500">
              TV Mode
            </Link>
            <Link href="/standings" className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium hover:bg-slate-800">
              Overall
            </Link>
            <Link href="/podium" className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium hover:bg-slate-800">
              Podium
            </Link>
          </div>
        </div>
      </header>

      {announcements.length > 0 && (
        <div className="border-b border-purple-500/20 bg-purple-950/30 px-6 py-2 text-center text-xs text-purple-200">
          {announcements[0]}
        </div>
      )}

      <main className="mx-auto max-w-7xl p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {EVENT_SLUGS.map((slug) => {
          const eventRows = rows.filter((r) => r.event_slug === slug);
          return (
            <section key={slug} className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-white">{EVENT_LABELS[slug]}</h2>
                <Link href={`/event/${slug}`} className="text-xs font-semibold text-purple-400 hover:underline">
                  Full Table &rarr;
                </Link>
              </div>
              <LeaderboardTable eventSlug={slug} rows={eventRows} compact />
            </section>
          );
        })}
      </main>
    </div>
  );
}
