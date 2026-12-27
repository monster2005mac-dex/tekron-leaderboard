"use client";

import Link from "next/link";
import { useLiveLeaderboard } from "@/hooks/useLiveLeaderboard";
import { ConnectionPill } from "@/components/tekron/ConnectionPill";
import { LeaderboardTable } from "@/components/tekron/LeaderboardTable";
import { PixelGuideWidget } from "@/components/tekron/PixelGuideWidget";
import { TekronCard3D } from "@/components/tekron/TekronCard3D";
import { TekronCoreScene3D } from "@/components/tekron/TekronCoreScene3D";
import { formatPrimaryMetric, sortLeaderboard } from "@/lib/tekron/ranking";
import { EVENT_LABELS, EVENT_SLUGS, type EventSlug } from "@/lib/tekron/types";

const MAP_TILES: Array<{
  slug?: EventSlug;
  href: string;
  label: string;
  icon: string;
  color: string;
}> = [
  { slug: "robo-soccer", href: "/event/robo-soccer", label: "ROBO SOCCER", icon: "⚽", color: "#10b981" },
  { slug: "line-follower", href: "/event/line-follower", label: "LINE FOLLOWER", icon: "⚡", color: "#38bdf8" },
  { slug: "drone-havoc", href: "/event/drone-havoc", label: "DRONE HAVOC", icon: "✦", color: "#a855f7" },
  { slug: "throttle-x", href: "/event/throttle-x", label: "THROTTLE X", icon: "◈", color: "#ff6b00" },
  { slug: "hardware-hack", href: "/event/hardware-hack", label: "HW HACKATHON", icon: "⌘", color: "#f43f5e" },
  { href: "/standings", label: "OVERALL", icon: "★", color: "#facc15" },
  { href: "/podium", label: "PODIUM", icon: "▲", color: "#e879f9" },
  { href: "/tv", label: "TV MODE", icon: "▣", color: "#22d3ee" },
];

export default function MasterLeaderboardHome() {
  const { rows, configs, status } = useLiveLeaderboard();
  const announcements = configs.map((c) => c.announcement).filter(Boolean);

  return (
    <div className="tk-scanlines relative min-h-screen text-[#f5f2ff]">
      {/* Exact tekronfest.com pixel-art night sky + violet/teal clouds */}
      <div className="tk-pixel-sky" />
      <div className="tk-pixel-sky-shade" />

      {/* Top NST × ADYPU Branding Pill */}
      <header className="relative z-20 flex flex-wrap items-center justify-center sm:justify-between gap-3 px-4 sm:px-8 pt-5">
        <div className="hidden sm:block w-28" />
        <div className="tk-brand-pill rounded-full px-5 py-2 flex items-center gap-3 text-[10px] sm:text-xs font-display font-bold tracking-[0.14em] text-violet-50">
          <span>NEWTON SCHOOL OF TECHNOLOGY</span>
          <span className="text-purple-400 font-black">X</span>
          <span>ADYPU</span>
        </div>
        <div className="flex items-center gap-2">
          <ConnectionPill status={status} />
        </div>
      </header>

      {/* Full-Viewport Replica Hero */}
      <section className="relative z-10 min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-4 py-8 text-center">
        <h1 className="font-pixel text-4xl sm:text-6xl lg:text-7xl tracking-wide leading-tight tk-title-3d">
          <span className="text-[#f5f2ff]">TEKRON</span>{" "}
          <span className="text-[#8b5cf6]">3.0</span>
        </h1>

        <div className="font-terminal mt-4 text-sm sm:text-lg tracking-[0.24em] text-violet-100">
          &gt; NEWTON SCHOOL OF TECHNOLOGY &lt;
        </div>

        {/* 4-box purple pixel countdown timer */}
        <div className="mt-6 inline-flex items-center gap-2 sm:gap-3 rounded-lg border-2 border-purple-500/70 bg-[#0d0a24]/88 px-4 py-3 shadow-[0_0_28px_rgba(123,63,228,0.5)]">
          {[
            { v: "05", l: "ARENAS" },
            { v: "08", l: "NODES" },
            { v: String(rows.length).padStart(2, "0"), l: "SQUADS" },
            { v: status === "live" ? "ON" : "..", l: "SYNC" },
          ].map((u) => (
            <div key={u.l} className="tk-digit-box rounded px-3 sm:px-4 py-2 min-w-[58px] sm:min-w-[68px]">
              <div className="font-pixel text-sm sm:text-lg text-white">{u.v}</div>
              <div className="font-terminal text-[10px] text-purple-300 mt-1">{u.l}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-5 gap-5 max-w-4xl w-full items-center tk-perspective">
          <div className="md:col-span-2 hidden md:block">
            <TekronCoreScene3D
              kind="trophy"
              accentHex="#facc15"
              label="CHAMPIONSHIP.3D"
              sublabel="DRAG TO ORBIT"
              height={190}
            />
          </div>
          <div className="md:col-span-3 flex flex-col items-center md:items-start text-center md:text-left gap-4">
            <p className="font-terminal text-xs sm:text-sm text-violet-100/85 leading-relaxed">
              {announcements[0] ??
                "Tekron is a premier tech fest that celebrates innovation, creativity, and problem-solving. Watch live scores stream from all 5 competition arenas in real time."}
            </p>
            <a
              href="#map"
              className="tk-explore-btn inline-block rounded px-10 py-3.5 font-pixel text-xs sm:text-sm uppercase tracking-widest"
            >
              EXPLORE
            </a>
          </div>
        </div>

        <div className="mt-10 font-terminal text-[11px] tracking-[0.2em] text-violet-200/75">
          &gt; WELCOME TO TEKRON 3.0<span className="tk-cursor" />
        </div>
      </section>

      {/* Replica /map — 8-Island Hub with 4 Corner Status Pills */}
      <section id="map" className="relative z-10 mx-auto max-w-6xl px-5 py-12 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-terminal uppercase tracking-[0.18em]">
          <span className="tk-brand-pill rounded px-3 py-1 text-purple-200">ARENAS: 5 ACTIVE</span>
          <span className="tk-brand-pill rounded px-3 py-1 text-cyan-200">TECH_PANEL: LIVE</span>
          <span className="tk-brand-pill rounded px-3 py-1 text-amber-200">PRIVACY: ZERO_PII</span>
          <span className="tk-brand-pill rounded px-3 py-1 text-emerald-200">// SYSTEM_VERSION_3.0</span>
        </div>

        <div className="text-center">
          <h2 className="font-pixel text-xl sm:text-3xl text-[#f5f2ff] drop-shadow-[0_4px_0_#1e1040]">
            ARENA <span className="text-[#8b5cf6]">MAP</span>
          </h2>
          <div className="cyber-divider max-w-xs mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 tk-perspective">
          {MAP_TILES.map((tile) => {
            const leader = tile.slug
              ? sortLeaderboard(
                  tile.slug,
                  rows.filter((r) => r.event_slug === tile.slug)
                ).ranked[0]
              : undefined;
            return (
              <TekronCard3D
                key={tile.label}
                intensity={12}
                glowColor={`${tile.color}44`}
                style={{ borderColor: `${tile.color}88` }}
                className="p-0"
              >
                <Link
                  href={tile.href}
                  className="p-4 flex flex-col items-center text-center gap-2 block"
                >
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center text-xl border-2"
                    style={{
                      borderColor: tile.color,
                      backgroundColor: `${tile.color}22`,
                      boxShadow: `0 0 18px ${tile.color}44`,
                    }}
                  >
                    {tile.icon}
                  </div>
                  <div className="font-pixel text-[9px] sm:text-[10px] text-white leading-snug">
                    {tile.label}
                  </div>
                  {tile.slug ? (
                    <div className="font-terminal text-[10px] text-amber-300 truncate w-full">
                      {leader ? `${leader.team_name} • ${formatPrimaryMetric(leader)}` : "AWAITING_RUN"}
                    </div>
                  ) : (
                    <div className="font-terminal text-[10px] text-cyan-300">OPEN →</div>
                  )}
                </Link>
              </TekronCard3D>
            );
          })}
        </div>
      </section>

      {/* Live Scoreboards */}
      <main className="relative z-10 mx-auto max-w-7xl px-5 pb-24 pt-2 space-y-6">
        <div className="text-center">
          <h2 className="font-pixel text-lg sm:text-2xl text-[#f5f2ff]">
            LIVE <span className="text-[#8b5cf6]">LEADERBOARDS</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {EVENT_SLUGS.map((slug) => (
            <section key={slug} className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-pixel text-[11px] text-white">{EVENT_LABELS[slug]}</h3>
                <Link
                  href={`/event/${slug}`}
                  className="font-terminal text-xs text-cyan-300 hover:underline"
                >
                  FULL →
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

      {/* Bottom-right pixel-art guide sprite + RPG dialogue box */}
      <PixelGuideWidget
        slides={[
          "Welcome to TEKRON 3.0! Join us for cutting-edge robotics, drones & hardware battles.",
          "Use the EXPLORE button to explore the arena map and live leaderboards.",
        ]}
      />
    </div>
  );
}
