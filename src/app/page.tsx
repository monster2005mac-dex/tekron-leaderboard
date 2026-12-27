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
      className="relative min-h-screen text-slate-100"
      style={{ "--tk-accent": "#7be8ff", "--tk-accent-glow": "rgba(123,232,255,0.3)" } as React.CSSProperties}
    >
      {/* Full-bleed atmospheric backdrop */}
      <div className="tf-hero-backdrop">
        <img src="/hero-bg.jpg" alt="Tekron 3.0 Arena" className="tf-hero-img" />
        <div className="tf-hero-vignette" />
        <div className="tf-ambient-orb" style={{ top: "16%", left: "32%" }} />
      </div>

      {/* Top chamfered HUD navigation bar */}
      <header className="relative z-20 flex items-start justify-between px-4 sm:px-8 pt-0">
        <div className="pt-4 font-black text-2xl italic tracking-tighter text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
          TK<span className="text-cyan-300">3</span>
          <sup className="text-[9px] not-italic ml-0.5 text-slate-300">™</sup>
        </div>

        <nav className="tf-topbar hidden md:flex items-center gap-8 px-10 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-100">
          <a href="#arenas" className="hover:text-cyan-300 transition">Arenas</a>
          <Link href="/standings" className="hover:text-cyan-300 transition">Overall</Link>
          <Link href="/podium" className="hover:text-cyan-300 transition">Podium</Link>
        </nav>

        <div className="mt-3 flex items-center gap-2">
          <ConnectionPill status={status} />
          <Link
            href="/tv"
            className="rounded-md border border-slate-300/35 bg-slate-900/65 backdrop-blur px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white hover:bg-slate-800/80 transition"
          >
            TV MODE
          </Link>
        </div>
      </header>

      {/* Left floating translucent icon dock */}
      <aside className="hidden lg:flex fixed left-4 top-1/2 -translate-y-1/2 z-20 tf-dock rounded-2xl py-4 px-2.5 flex-col items-center gap-5 text-[10px] text-slate-200">
        <a href="#top" className="flex flex-col items-center gap-1 hover:text-cyan-300 transition">
          <span className="text-base">⌂</span>
          <span>Home</span>
        </a>
        <a href="#arenas" className="flex flex-col items-center gap-1 hover:text-cyan-300 transition">
          <span className="text-base">◈</span>
          <span>Events</span>
        </a>
        <Link href="/standings" className="flex flex-col items-center gap-1 hover:text-cyan-300 transition">
          <span className="text-base">◎</span>
          <span>Ranks</span>
        </Link>
        <Link href="/podium" className="flex flex-col items-center gap-1 hover:text-cyan-300 transition">
          <span className="text-base">△</span>
          <span>Podium</span>
        </Link>
        <Link href="/tv" className="flex flex-col items-center gap-1 hover:text-cyan-300 transition">
          <span className="text-base">⚡</span>
          <span>TV</span>
        </Link>
      </aside>

      {/* Right floating translucent event shortcut dock */}
      <aside className="hidden lg:flex fixed right-4 top-1/2 -translate-y-1/2 z-20 tf-dock rounded-2xl py-4 px-3 flex-col items-center gap-4 text-[10px] font-mono font-bold text-slate-200">
        <Link href="/event/robo-soccer" title="Robo Soccer" className="hover:text-emerald-300 transition">RS</Link>
        <Link href="/event/line-follower" title="Line Follower" className="hover:text-sky-300 transition">LF</Link>
        <Link href="/event/drone-havoc" title="Drone Havoc" className="hover:text-violet-300 transition">DH</Link>
        <Link href="/event/throttle-x" title="Throttle X" className="hover:text-orange-300 transition">TX</Link>
        <Link href="/event/hardware-hack" title="Hardware Hackathon" className="hover:text-rose-300 transition">HH</Link>
      </aside>

      {/* Cinematic full-screen Techfest-style Hero */}
      <section
        id="top"
        className="relative z-10 min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-6 text-center"
      >
        <div className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.34em] text-amber-200/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          5 Arenas &bull; Live Real-Time Broadcast
        </div>
        <h1 className="tf-title-chrome mt-3 text-6xl sm:text-8xl font-black tracking-tight leading-none">
          Tekron 3.0
        </h1>
        <div className="mt-3 font-serif text-base sm:text-2xl uppercase tracking-[0.22em] text-slate-100/95 drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
          National Robotics &amp; Tech Festival
        </div>
        <p className="mt-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.28em] text-cyan-200/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
          {announcements[0] ?? "An Autonomous Renaissance"}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#arenas"
            className="rounded-lg bg-cyan-400 px-6 py-2.5 font-mono text-xs font-black uppercase tracking-[0.2em] text-slate-950 hover:bg-cyan-300 transition shadow-[0_0_28px_rgba(123,232,255,0.4)]"
          >
            View Live Standings
          </a>
          <Link
            href="/tv"
            className="rounded-lg border border-slate-200/35 bg-slate-950/60 backdrop-blur px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-white hover:bg-slate-800/80 transition"
          >
            Launch TV Wallboard
          </Link>
        </div>

        <a
          href="#arenas"
          className="mt-14 flex flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-[0.34em] text-slate-200/85 hover:text-cyan-200 transition"
        >
          <span>Scroll</span>
          <div className="tf-scroll-line" />
        </a>
      </section>

      {/* Live 5-Event Arena Standings Section */}
      <main id="arenas" className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 cyber-card p-6 space-y-3">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300">
              LIVE TELEMETRY FEED • ZERO PII
            </div>
            <h2 className="text-3xl font-black tracking-tight text-white">
              All 5 Competitions — Live
            </h2>
            <p className="text-sm text-slate-300/85 max-w-xl">
              Scores stream directly from arena ESP32 sensors and judge tablets with sub-second Supabase Realtime sync.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {EVENT_SLUGS.map((slug) => (
                <Link
                  key={slug}
                  href={`/event/${slug}`}
                  className="rounded-full border border-slate-400/25 bg-slate-900/70 px-3 py-1 font-mono text-[11px] font-bold text-slate-100 hover:border-cyan-300 hover:text-cyan-200 transition"
                >
                  {EVENT_LABELS[slug]} →
                </Link>
              ))}
            </div>
          </div>
          <CyberHero3D
            kind="podium"
            accent="#7be8ff"
            secondary="#f59e0b"
            label="CHAMPIONSHIP PODIUM • 3D"
            sublabel="ALL 5 EVENTS LIVE"
            height={185}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {EVENT_SLUGS.map((slug) => {
            const eventRows = rows.filter((r) => r.event_slug === slug);
            return (
              <section key={slug} className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-black tracking-tight text-white uppercase drop-shadow">
                    {EVENT_LABELS[slug]}
                  </h3>
                  <Link
                    href={`/event/${slug}`}
                    className="font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300 hover:underline"
                  >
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
