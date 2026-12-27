"use client";

import Link from "next/link";
import { useLiveLeaderboard } from "@/hooks/useLiveLeaderboard";
import { ConnectionPill } from "@/components/tekron/ConnectionPill";
import { LeaderboardTable } from "@/components/tekron/LeaderboardTable";
import { TekronIslandWorld3D } from "@/components/tekron/TekronIslandWorld3D";
import { formatPrimaryMetric, sortLeaderboard } from "@/lib/tekron/ranking";
import { EVENT_LABELS, EVENT_SLUGS, type EventSlug } from "@/lib/tekron/types";

const ARENA_COLORS: Record<EventSlug, string> = {
  "robo-soccer": "#10b981",
  "line-follower": "#38bdf8",
  "drone-havoc": "#a855f7",
  "throttle-x": "#ff6b00",
  "hardware-hack": "#f43f5e",
};

const ARENA_CODES: Record<EventSlug, string> = {
  "robo-soccer": "ISLAND_01 // RS",
  "line-follower": "ISLAND_02 // LF",
  "drone-havoc": "ISLAND_03 // DH",
  "throttle-x": "ISLAND_04 // TX",
  "hardware-hack": "ISLAND_05 // HH",
};

export default function MasterLeaderboardHome() {
  const { rows, configs, status } = useLiveLeaderboard();
  const announcements = configs.map((c) => c.announcement).filter(Boolean);

  return (
    <div className="tk-scanlines relative min-h-screen text-violet-50">
      {/* Advanced 3D Floating-Island Archipelago World */}
      <TekronIslandWorld3D accentHex="#8b5cf6" />

      {/* Top NST × ADYPU Co-Branding Bar */}
      <header className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-8 pt-5">
        <div className="tk-brand-pill rounded-full px-4 py-1.5 flex items-center gap-2.5 text-[10px] sm:text-[11px] font-display font-bold tracking-[0.14em] text-violet-50">
          <span>NEWTON SCHOOL OF TECH</span>
          <span className="text-purple-400 font-black">×</span>
          <span>ADYPU</span>
        </div>

        <div className="flex items-center gap-2">
          <ConnectionPill status={status} />
          <Link
            href="/tv"
            className="tk-pixel-btn rounded px-3.5 py-2 font-pixel text-[9px] uppercase tracking-wider"
          >
            TV.MODE
          </Link>
        </div>
      </header>

      {/* Full-Viewport Hero */}
      <section className="relative z-10 min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-4 py-10 text-center">
        <div className="font-terminal text-xs sm:text-sm uppercase tracking-[0.26em] text-cyan-300">
          &gt; NEWTON SCHOOL OF TECHNOLOGY &lt;<span className="tk-cursor" />
        </div>

        <h1 className="font-pixel mt-5 text-4xl sm:text-6xl lg:text-7xl tracking-wider leading-tight text-violet-50 cyber-text-glow">
          TEKRON <span className="text-purple-400">3.0</span>
        </h1>

        <p className="font-display mt-4 text-sm sm:text-lg uppercase tracking-[0.2em] text-violet-100/90 max-w-2xl">
          {announcements[0] ?? "Live 5-Arena Robotics & Hardware Championship"}
        </p>

        {/* Terminal Stats Pill Row (evolution of tekronfest.com stats) */}
        <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl w-full">
          <div className="cyber-panel rounded-lg px-3 py-2.5">
            <div className="font-terminal text-[10px] uppercase text-violet-300/80">ARENAS</div>
            <div className="font-pixel text-sm sm:text-base text-white mt-1">05</div>
          </div>
          <div className="cyber-panel rounded-lg px-3 py-2.5">
            <div className="font-terminal text-[10px] uppercase text-violet-300/80">NODES</div>
            <div className="font-pixel text-sm sm:text-base text-cyan-300 mt-1">08</div>
          </div>
          <div className="cyber-panel rounded-lg px-3 py-2.5">
            <div className="font-terminal text-[10px] uppercase text-violet-300/80">SQUADS</div>
            <div className="font-pixel text-sm sm:text-base text-purple-300 mt-1">
              {String(rows.length).padStart(2, "0")}
            </div>
          </div>
          <div className="cyber-panel rounded-lg px-3 py-2.5">
            <div className="font-terminal text-[10px] uppercase text-violet-300/80">SYNC</div>
            <div className="font-pixel text-sm sm:text-base text-amber-300 mt-1">LIVE</div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#arena-map"
            className="tk-pixel-btn rounded-md px-7 py-3.5 font-pixel text-[11px] uppercase tracking-wider"
          >
            EXPLORE MAP →
          </a>
          <Link
            href="/standings"
            className="tk-brand-pill rounded-md px-6 py-3 font-terminal text-xs uppercase tracking-[0.2em] text-cyan-200 hover:border-cyan-400 transition"
          >
            OVERALL.RANKS
          </Link>
          <Link
            href="/podium"
            className="tk-brand-pill rounded-md px-6 py-3 font-terminal text-xs uppercase tracking-[0.2em] text-amber-200 hover:border-amber-400 transition"
          >
            PODIUM.EXE
          </Link>
        </div>

        <div className="mt-12 font-terminal text-[11px] uppercase tracking-[0.22em] text-violet-200/75">
          &gt; WELCOME_TO_TEKRON_3.0 // ZERO_PII_PUBLIC_HUB
        </div>
      </section>

      {/* Interactive ARENA.MAP — 5 Floating-Island Quick Cards */}
      <section id="arena-map" className="relative z-10 mx-auto max-w-7xl px-6 py-10 space-y-6">
        <div className="text-center space-y-2">
          <div className="font-terminal text-xs uppercase tracking-[0.26em] text-cyan-300">
            // ARENA_MAP.SYS
          </div>
          <h2 className="font-pixel text-2xl sm:text-3xl text-violet-50 cyber-text-glow">
            SELECT <span className="text-purple-400">ISLAND</span>
          </h2>
          <div className="cyber-divider max-w-md mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {EVENT_SLUGS.map((slug) => {
            const { ranked } = sortLeaderboard(
              slug,
              rows.filter((r) => r.event_slug === slug)
            );
            const leader = ranked[0];
            const color = ARENA_COLORS[slug];
            return (
              <Link
                key={slug}
                href={`/event/${slug}`}
                className="cyber-card p-4 flex flex-col justify-between gap-3 group"
                style={{ borderColor: `${color}66` }}
              >
                <div>
                  <div className="font-terminal text-[10px] tracking-[0.16em]" style={{ color }}>
                    {ARENA_CODES[slug]}
                  </div>
                  <div className="font-display text-sm font-black uppercase text-white mt-1 group-hover:text-cyan-200 transition">
                    {EVENT_LABELS[slug]}
                  </div>
                </div>
                <div className="border-t border-violet-500/25 pt-2.5">
                  <div className="font-terminal text-[10px] text-violet-300/75 uppercase">
                    TOP_LEADER:
                  </div>
                  <div className="font-display text-xs font-bold text-amber-300 truncate mt-0.5">
                    {leader ? leader.team_name : "AWAITING_RUN"}
                  </div>
                  <div className="font-terminal text-[11px] text-slate-300">
                    {leader ? formatPrimaryMetric(leader) : "—"}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Live 5-Arena Terminal Leaderboards */}
      <main className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-4 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-terminal text-[11px] uppercase tracking-[0.22em] text-cyan-300">
              // LIVE_SCOREBOARDS.EXE
            </div>
            <h2 className="font-display text-2xl font-black uppercase text-white">
              Real-Time Standings
            </h2>
          </div>
          <span className="font-terminal text-[11px] text-violet-300/75">
            // SYSTEM_VERSION_3.0
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {EVENT_SLUGS.map((slug) => (
            <section key={slug} className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-black uppercase tracking-wider text-white flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: ARENA_COLORS[slug], boxShadow: `0 0 10px ${ARENA_COLORS[slug]}` }}
                  />
                  {EVENT_LABELS[slug]}
                </h3>
                <Link
                  href={`/event/${slug}`}
                  className="font-terminal text-[11px] uppercase tracking-wider text-cyan-300 hover:underline"
                >
                  OPEN →
                </Link>
              </div>
              <LeaderboardTable
                eventSlug={slug}
                rows={rows.filter((r) => r.event_slug === slug)}
                compact
              />
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
