"use client";

import Link from "next/link";
import { useLiveLeaderboard } from "@/hooks/useLiveLeaderboard";
import { ConnectionPill } from "@/components/tekron/ConnectionPill";
import { GameHudShell } from "@/components/tekron/GameHudShell";
import { TekronCard3D } from "@/components/tekron/TekronCard3D";
import { computeOverallStandings } from "@/lib/tekron/ranking";

export default function OverallStandingsPage() {
  const { rows, status } = useLiveLeaderboard();
  const standings = computeOverallStandings(rows);

  const hotbar = [
    { id: "home", label: "HUB", code: "HOME", icon: "⌂", color: "#22d3ee", href: "/" },
    { id: "rs", label: "SOCCER", code: "ISLAND_01", icon: "⚽", color: "#10b981", href: "/event/robo-soccer" },
    { id: "lf", label: "LINE", code: "ISLAND_02", icon: "⚡", color: "#38bdf8", href: "/event/line-follower" },
    { id: "dh", label: "DRONE", code: "ISLAND_03", icon: "✦", color: "#a855f7", href: "/event/drone-havoc" },
    { id: "tx", label: "THROTTLE", code: "ISLAND_04", icon: "◈", color: "#ff6b00", href: "/event/throttle-x" },
    { id: "hh", label: "HACK", code: "ISLAND_05", icon: "⌘", color: "#f43f5e", href: "/event/hardware-hack" },
    { id: "overall", label: "OVERALL", code: "RANKS", icon: "★", color: "#facc15", href: "/standings", active: true },
    { id: "podium", label: "PODIUM", code: "CEREMONY", icon: "▲", color: "#e879f9", href: "/podium" },
  ];

  return (
    <GameHudShell
      siteName="OVERALL"
      subtitle="CHAMPIONSHIP AGGREGATE POINTS"
      badge="TEKRON 3.0 // RANKS.SYS"
      accentHex="#facc15"
      hotbar={hotbar}
      headerRight={<ConnectionPill status={status} />}
    >
      <div className="mx-auto max-w-5xl p-6 space-y-5 tk-perspective">
        <Link href="/" className="font-terminal text-xs text-cyan-300 hover:underline">&larr; BACK TO MAP</Link>
        <TekronCard3D intensity={3} className="overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#130d2e] font-terminal text-[11px] uppercase tracking-[0.16em] text-cyan-300 border-b border-purple-500/35">
              <tr>
                <th className="px-4 py-3 w-12">#</th>
                <th className="px-4 py-3">Squad</th>
                <th className="px-4 py-3 text-right">Arenas</th>
                <th className="px-4 py-3 text-right">Total Pts</th>
              </tr>
            </thead>
            <tbody>
              {standings.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center font-terminal text-violet-300/70 text-xs">
                    &gt; NO_RANKED_RUNS_YET
                  </td>
                </tr>
              ) : (
                standings.map((s, idx) => (
                  <tr key={s.team_code} className="border-t border-purple-500/20 hover:bg-purple-500/10">
                    <td className="px-4 py-3 font-pixel text-xs text-amber-300">{idx + 1}</td>
                    <td className="px-4 py-3">
                      <Link href={`/team/${s.team_code}`} className="font-display font-bold text-white hover:text-cyan-300">
                        {s.team_name}
                      </Link>
                      <div className="font-terminal text-xs text-violet-300/75">{s.team_code}</div>
                    </td>
                    <td className="px-4 py-3 text-right font-terminal">{s.events_played}</td>
                    <td className="px-4 py-3 text-right font-pixel text-xs text-amber-300">{s.total_points}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </TekronCard3D>
      </div>
    </GameHudShell>
  );
}
