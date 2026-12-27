"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useLiveLeaderboard } from "@/hooks/useLiveLeaderboard";
import { ConnectionPill } from "@/components/tekron/ConnectionPill";
import { LeaderboardTable } from "@/components/tekron/LeaderboardTable";
import { GameHudShell } from "@/components/tekron/GameHudShell";
import { TekronCoreScene3D } from "@/components/tekron/TekronCoreScene3D";
import { EVENT_LABELS, EVENT_SLUGS, type EventSlug } from "@/lib/tekron/types";

const COLORS: Record<EventSlug, string> = {
  "robo-soccer": "#10b981",
  "line-follower": "#38bdf8",
  "drone-havoc": "#a855f7",
  "throttle-x": "#ff6b00",
  "hardware-hack": "#f43f5e",
};

export default function EventDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug as EventSlug;
  const valid = EVENT_SLUGS.includes(slug);
  const { rows, status } = useLiveLeaderboard(valid ? slug : undefined);

  const hotbar = [
    { id: "home", label: "HUB", code: "HOME", icon: "⌂", color: "#22d3ee", href: "/" },
    { id: "rs", label: "SOCCER", code: "ISLAND_01", icon: "⚽", color: "#10b981", href: "/event/robo-soccer", active: slug === "robo-soccer" },
    { id: "lf", label: "LINE", code: "ISLAND_02", icon: "⚡", color: "#38bdf8", href: "/event/line-follower", active: slug === "line-follower" },
    { id: "dh", label: "DRONE", code: "ISLAND_03", icon: "✦", color: "#a855f7", href: "/event/drone-havoc", active: slug === "drone-havoc" },
    { id: "tx", label: "THROTTLE", code: "ISLAND_04", icon: "◈", color: "#ff6b00", href: "/event/throttle-x", active: slug === "throttle-x" },
    { id: "hh", label: "HACK", code: "ISLAND_05", icon: "⌘", color: "#f43f5e", href: "/event/hardware-hack", active: slug === "hardware-hack" },
    { id: "overall", label: "OVERALL", code: "RANKS", icon: "★", color: "#facc15", href: "/standings" },
    { id: "podium", label: "PODIUM", code: "CEREMONY", icon: "▲", color: "#e879f9", href: "/podium" },
  ];

  if (!valid) {
    return (
      <GameHudShell siteName="UNKNOWN" subtitle="ARENA NOT FOUND" hotbar={hotbar}>
        <div className="min-h-[60vh] flex items-center justify-center font-terminal text-violet-200">
          Unknown event. <Link href="/" className="ml-2 text-cyan-300 underline">Return to Hub</Link>
        </div>
      </GameHudShell>
    );
  }

  return (
    <GameHudShell
      siteName={EVENT_LABELS[slug].toUpperCase()}
      subtitle="LIVE ARENA STANDINGS"
      badge={`ARENA // ${slug.toUpperCase()}`}
      accentHex={COLORS[slug]}
      hotbar={hotbar}
      headerRight={<ConnectionPill status={status} />}
    >
      <div className="mx-auto max-w-6xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start tk-perspective">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="font-terminal text-xs text-cyan-300 hover:underline">&larr; BACK TO MAP</Link>
            <span className="font-terminal text-xs text-violet-300">{rows.length} SQUADS</span>
          </div>
          <LeaderboardTable eventSlug={slug} rows={rows} />
        </div>
        <div>
          <TekronCoreScene3D
            kind="arena"
            accentHex={COLORS[slug]}
            label={`${slug.toUpperCase()}.3D`}
            sublabel="DRAG TO ORBIT"
            height={230}
          />
        </div>
      </div>
    </GameHudShell>
  );
}
