"use client";

import Link from "next/link";
import { useLiveLeaderboard } from "@/hooks/useLiveLeaderboard";
import { ConnectionPill } from "@/components/tekron/ConnectionPill";
import { LeaderboardTable } from "@/components/tekron/LeaderboardTable";
import { CyberHero3D } from "@/components/tekron/CyberHero3D";
import { EVENT_LABELS, EVENT_SLUGS } from "@/lib/tekron/types";

export default function MasterLeaderboardHome() {
  const { rows, configs, status } = useLiveLeaderboard();
  const announcements = configs.map((c) => c.announcement).filter(Boolean);

  return (
    <div
      className="cyber-bg min-h-screen text-slate-100"
      style={{ "--tk-accent": "#a855f7", "--tk-accent-glow": "rgba(168,85,247,0.24)" } as React.CSSProperties}
    >
      <header className="border-b border-purple-500/25 bg-slate-950/75 backdrop-blur-md px-6 py-4 sticky top-0 z-20">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-purple-300">
              TEKRON 3.0 &bull; LIVE PUBLIC HUB &bull; ZERO PII
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white">
              All Competitions Leaderboard
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ConnectionPill status={status} />
            <Link href="/tv" className="rounded-lg bg-purple-500 px-3.5 py-1.5 font-mono text-xs font-black uppercase tracking-wider text-white hover:bg-purple-400 transition">
              TV Mode
            </Link>
            <Link href="/standings" className="rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider hover:border-purple-400/50 transition">
              Overall
            </Link>
            <Link href="/podium" className="rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider hover:border-purple-400/50 transition">
              Podium
            </Link>
          </div>
        </div>
      </header>

      {announcements.length > 0 && (
        <div className="border-b border-purple-500/20 bg-purple-950/40 px-6 py-2 text-center font-mono text-[11px] uppercase tracking-wider text-purple-200">
          {announcements[0]}
        </div>
      )}

      <main className="mx-auto max-w-7xl p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 cyber-card p-6 space-y-3">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
              LIVE ARENA BROADCAST
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              5 Arenas. <span className="text-purple-400">One Live Feed.</span>
            </h2>
            <p className="text-sm text-slate-400 max-w-xl">
              Real-time rankings synced directly from arena ESP32 sensors and judges across Robo Soccer, Line Follower, Drone Havoc, Throttle X, and Hardware Hackathon.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {EVENT_SLUGS.map((slug) => (
                <Link
                  key={slug}
                  href={`/event/${slug}`}
                  className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 font-mono text-[11px] font-bold text-slate-200 hover:border-purple-400 hover:text-purple-200 transition"
                >
                  {EVENT_LABELS[slug]} →
                </Link>
              ))}
            </div>
          </div>
          <CyberHero3D
            kind="podium"
            accent="#a855f7"
            secondary="#00f0ff"
            label="CHAMPIONSHIP PODIUM • 3D"
            sublabel="ALL 5 EVENTS LIVE"
            height={180}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {EVENT_SLUGS.map((slug) => {
            const eventRows = rows.filter((r) => r.event_slug === slug);
            return (
              <section key={slug} className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-black tracking-tight text-white uppercase">
                    {EVENT_LABELS[slug]}
                  </h3>
                  <Link href={`/event/${slug}`} className="font-mono text-[11px] font-bold uppercase tracking-wider text-purple-300 hover:underline">
                    Full →
                  </Link>
                </div>
                <LeaderboardTable eventSlug={slug} rows={eventRows} compact />
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
