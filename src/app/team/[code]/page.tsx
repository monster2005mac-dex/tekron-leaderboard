"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useLiveLeaderboard } from "@/hooks/useLiveLeaderboard";
import { GameHudShell } from "@/components/tekron/GameHudShell";
import { TekronCard3D } from "@/components/tekron/TekronCard3D";
import { formatPrimaryMetric } from "@/lib/tekron/ranking";
import { EVENT_LABELS } from "@/lib/tekron/types";

export default function TeamLookupPage() {
  const params = useParams<{ code: string }>();
  const code = String(params.code ?? "").toUpperCase();
  const { rows } = useLiveLeaderboard();
  const teamRows = rows.filter((r) => r.team_code.toUpperCase() === code);

  const hotbar = [
    { id: "home", label: "HUB", code: "HOME", icon: "⌂", color: "#22d3ee", href: "/" },
    { id: "overall", label: "OVERALL", code: "RANKS", icon: "★", color: "#facc15", href: "/standings" },
    { id: "podium", label: "PODIUM", code: "CEREMONY", icon: "▲", color: "#e879f9", href: "/podium" },
    { id: "tv", label: "TV MODE", code: "WALLBOARD", icon: "▣", color: "#22d3ee", href: "/tv" },
  ];

  return (
    <GameHudShell
      siteName={teamRows[0]?.team_name ?? code}
      subtitle="ZERO-PII SQUAD DOSSIER"
      badge={`SQUAD // ${code}`}
      accentHex="#22d3ee"
      hotbar={hotbar}
    >
      <div className="mx-auto max-w-3xl p-6 space-y-5 tk-perspective">
        <Link href="/" className="font-terminal text-xs text-cyan-300 hover:underline">&larr; BACK TO MAP</Link>
        <div>
          <div className="font-terminal text-sm text-cyan-300">{code}</div>
          <h1 className="font-pixel text-xl sm:text-2xl text-white mt-1">{teamRows[0]?.team_name ?? "SQUAD LOOKUP"}</h1>
        </div>

        {teamRows.length === 0 ? (
          <TekronCard3D className="p-6 font-terminal text-sm text-violet-300">
            &gt; NO_ENROLLMENTS_FOUND for {code}.
          </TekronCard3D>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {teamRows.map((r) => (
              <TekronCard3D key={r.enrollment_id} className="p-5 flex items-center justify-between gap-3">
                <div>
                  <div className="font-display font-bold text-lg text-white">{EVENT_LABELS[r.event_slug]}</div>
                  <div className="font-terminal text-xs text-violet-300 mt-0.5">
                    GATE: {r.checked_in ? "IN" : "WAIT"} &bull; INSPECTION: {r.inspection.toUpperCase()}
                  </div>
                </div>
                <div className="font-pixel text-xs sm:text-sm text-amber-300">{formatPrimaryMetric(r)}</div>
              </TekronCard3D>
            ))}
          </div>
        )}
      </div>
    </GameHudShell>
  );
}
