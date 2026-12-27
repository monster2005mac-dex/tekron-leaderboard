"use client";

import Link from "next/link";
import { useLiveLeaderboard } from "@/hooks/useLiveLeaderboard";
import { ConnectionPill } from "@/components/tekron/ConnectionPill";
import { LeaderboardTable } from "@/components/tekron/LeaderboardTable";
import { PixelGuideWidget } from "@/components/tekron/PixelGuideWidget";
import { TekronCard3D } from "@/components/tekron/TekronCard3D";
import { TekronCoreScene3D } from "@/components/tekron/TekronCoreScene3D";
import { MinecraftWorld3D } from "@/components/tekron/MinecraftWorld3D";
import { GameHudShell } from "@/components/tekron/GameHudShell";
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

  const hotbar = [
    { id: "home", label: "HUB", code: "HOME", icon: "⌂", color: "#22d3ee", href: "/", active: true },
    { id: "rs", label: "SOCCER", code: "ISLAND_01", icon: "⚽", color: "#10b981", href: "/event/robo-soccer" },
    { id: "lf", label: "LINE", code: "ISLAND_02", icon: "⚡", color: "#38bdf8", href: "/event/line-follower" },
    { id: "dh", label: "DRONE", code: "ISLAND_03", icon: "✦", color: "#a855f7", href: "/event/drone-havoc" },
    { id: "tx", label: "THROTTLE", code: "ISLAND_04", icon: "◈", color: "#ff6b00", href: "/event/throttle-x" },
    { id: "hh", label: "HACK", code: "ISLAND_05", icon: "⌘", color: "#f43f5e", href: "/event/hardware-hack" },
    { id: "overall", label: "OVERALL", code: "RANKS", icon: "★", color: "#facc15", href: "/standings" },
    { id: "podium", label: "PODIUM", code: "CEREMONY", icon: "▲", color: "#e879f9", href: "/podium" },
  ];

  return (
    <GameHudShell
      siteName="LIVE HUB"
      subtitle="ZERO-PII PUBLIC ARCHIPELAGO • ALL 5 ARENAS CONNECTED"
      badge="TEKRON 3.0 // NODE_07"
      accentHex="#facc15"
      hotbar={hotbar}
      headerRight={
        <>
          <ConnectionPill status={status} />
          <Link
            href="/tv"
            className="rounded border-2 border-cyan-400/60 bg-cyan-950/50 px-3 py-1.5 font-pixel text-[9px] text-cyan-200 hover:bg-cyan-900/60"
          >
            TV
          </Link>
        </>
      }
    >
      {/* Full-Viewport Minecraft 3D Voxel Hero */}
      <section className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center px-4 py-10 text-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-85 pointer-events-none">
          <MinecraftWorld3D biome="trophy" accentHex="#facc15" fullscreen />
        </div>
        <div className="relative z-10 flex flex-col items-center">
        <div className="tk-brand-pill px-5 py-1.5 mb-5 flex items-center gap-3 text-[10px] sm:text-xs font-pixel text-slate-100">
          <span>NST</span>
          <span className="text-lime-400">×</span>
          <span>ADYPU</span>
          <span className="text-amber-300 hidden sm:inline">• VOXEL EDITION</span>
        </div>

        <h1 className="font-pixel text-4xl sm:text-6xl lg:text-7xl tracking-wide leading-tight tk-title-3d">
          TEKRON <span className="text-lime-400">3.0</span>
        </h1>

        <div className="font-terminal mt-4 text-sm sm:text-lg tracking-[0.2em] text-amber-300 drop-shadow-[2px_2px_0_#000]">
          &gt; NEWTON SCHOOL OF TECHNOLOGY &lt;
        </div>

        <div className="mt-6 inline-flex items-center gap-2 sm:gap-3 mc-panel px-4 py-3">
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
              height={195}
            />
          </div>
          <div className="md:col-span-3 flex flex-col items-center md:items-start text-center md:text-left gap-4">
            <p className="font-terminal text-xs sm:text-sm text-violet-100/85 leading-relaxed">
              {announcements[0] ??
                "Enter the Tekron 3.0 floating-island archipelago. Every arena, leaderboard, podium, and team card is linked live — press [M] anytime for the World Map."}
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <a
                href="#map"
                className="tk-explore-btn inline-block rounded px-8 py-3 font-pixel text-xs uppercase tracking-widest"
              >
                EXPLORE
              </a>
              <Link
                href="/podium"
                className="rounded border-2 border-amber-400/70 bg-amber-950/50 px-5 py-3 font-pixel text-[10px] text-amber-200 hover:bg-amber-900/60"
              >
                PODIUM
              </Link>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Interactive 8-Tile Arena Map */}
      <section id="map" className="mx-auto max-w-6xl px-5 py-10 space-y-6">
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
      <main className="mx-auto max-w-7xl px-5 pb-10 pt-2 space-y-6">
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

      <PixelGuideWidget
        slides={[
          "Press [M] anytime to open the full Tekron 3.0 World Map across all 8 sites!",
          "Use the bottom RPG hotbar or keys [1]-[8] to jump between arenas instantly.",
        ]}
      />
    </GameHudShell>
  );
}
