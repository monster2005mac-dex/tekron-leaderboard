"use client";

import { useState } from "react";
import Link from "next/link";
import { useLiveLeaderboard } from "@/hooks/useLiveLeaderboard";
import { GameHudShell } from "@/components/tekron/GameHudShell";
import { TekronCard3D } from "@/components/tekron/TekronCard3D";
import { TekronCoreScene3D } from "@/components/tekron/TekronCoreScene3D";
import { formatPrimaryMetric, sortLeaderboard } from "@/lib/tekron/ranking";
import { EVENT_LABELS, EVENT_SLUGS, type EventSlug } from "@/lib/tekron/types";

export default function PodiumPage() {
  const [selected, setSelected] = useState<EventSlug>("robo-soccer");
  const { rows } = useLiveLeaderboard(selected);
  const { ranked } = sortLeaderboard(selected, rows);
  const [first, second, third] = ranked;

  const hotbar = [
    { id: "home", label: "HUB", code: "HOME", icon: "⌂", color: "#22d3ee", href: "/" },
    { id: "rs", label: "SOCCER", code: "ISLAND_01", icon: "⚽", color: "#10b981", href: "/event/robo-soccer" },
    { id: "lf", label: "LINE", code: "ISLAND_02", icon: "⚡", color: "#38bdf8", href: "/event/line-follower" },
    { id: "dh", label: "DRONE", code: "ISLAND_03", icon: "✦", color: "#a855f7", href: "/event/drone-havoc" },
    { id: "tx", label: "THROTTLE", code: "ISLAND_04", icon: "◈", color: "#ff6b00", href: "/event/throttle-x" },
    { id: "hh", label: "HACK", code: "ISLAND_05", icon: "⌘", color: "#f43f5e", href: "/event/hardware-hack" },
    { id: "overall", label: "OVERALL", code: "RANKS", icon: "★", color: "#facc15", href: "/standings" },
    { id: "podium", label: "PODIUM", code: "CEREMONY", icon: "▲", color: "#e879f9", href: "/podium", active: true },
  ];

  return (
    <GameHudShell
      siteName="PODIUM"
      subtitle="CEREMONY WINNERS STAGE"
      badge="TEKRON 3.0 // PODIUM.EXE"
      accentHex="#e879f9"
      hotbar={hotbar}
    >
      <div className="mx-auto max-w-5xl p-6 space-y-6 tk-perspective">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className="font-terminal text-xs text-cyan-300 hover:underline">&larr; BACK TO MAP</Link>
          <div className="flex flex-wrap gap-1.5">
            {EVENT_SLUGS.map((slug) => (
              <button
                key={slug}
                onClick={() => setSelected(slug)}
                className={`rounded border px-3 py-1.5 font-pixel text-[8px] uppercase cursor-pointer transition ${
                  selected === slug
                    ? "bg-purple-600 border-cyan-300 text-white"
                    : "bg-[#0d0a24] border-purple-500/40 text-violet-200 hover:border-purple-300"
                }`}
              >
                {EVENT_LABELS[slug]}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-sm mx-auto">
          <TekronCoreScene3D kind="trophy" accentHex="#facc15" label="TROPHY.3D" sublabel="DRAG TO ORBIT" height={175} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <TekronCard3D intensity={10} className="p-5 text-center h-48 flex flex-col justify-between">
            <div className="font-pixel text-xs text-slate-300">2ND</div>
            <div>
              <div className="font-display font-bold text-lg text-white">{second?.team_name ?? "TBD"}</div>
              <div className="font-terminal text-xs text-violet-300">{second?.team_code ?? "—"}</div>
              <div className="font-terminal text-sm text-cyan-300 mt-1">{second ? formatPrimaryMetric(second) : "—"}</div>
            </div>
          </TekronCard3D>
          <TekronCard3D intensity={12} glowColor="rgba(250,204,21,0.35)" className="p-5 text-center h-64 flex flex-col justify-between border-amber-400/70">
            <div className="font-pixel text-sm text-amber-300">★ 1ST ★</div>
            <div>
              <div className="font-display font-black text-xl text-amber-200">{first?.team_name ?? "TBD"}</div>
              <div className="font-terminal text-xs text-amber-300/80">{first?.team_code ?? "—"}</div>
              <div className="font-terminal text-base font-bold text-white mt-1">{first ? formatPrimaryMetric(first) : "—"}</div>
            </div>
          </TekronCard3D>
          <TekronCard3D intensity={10} className="p-5 text-center h-44 flex flex-col justify-between">
            <div className="font-pixel text-xs text-orange-300">3RD</div>
            <div>
              <div className="font-display font-bold text-lg text-white">{third?.team_name ?? "TBD"}</div>
              <div className="font-terminal text-xs text-violet-300">{third?.team_code ?? "—"}</div>
              <div className="font-terminal text-sm text-cyan-300 mt-1">{third ? formatPrimaryMetric(third) : "—"}</div>
            </div>
          </TekronCard3D>
        </div>
      </div>
    </GameHudShell>
  );
}
