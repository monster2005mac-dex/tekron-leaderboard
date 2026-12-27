"use client";

import { useState } from "react";
import Link from "next/link";
import { useLiveLeaderboard } from "@/hooks/useLiveLeaderboard";
import { formatPrimaryMetric, sortLeaderboard } from "@/lib/tekron/ranking";
import { EVENT_LABELS, EVENT_SLUGS, type EventSlug } from "@/lib/tekron/types";

export default function PodiumPage() {
  const [selected, setSelected] = useState<EventSlug>("robo-soccer");
  const { rows } = useLiveLeaderboard(selected);
  const { ranked } = sortLeaderboard(selected, rows);
  const [first, second, third] = ranked;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link href="/" className="text-xs font-semibold text-purple-400 hover:underline">&larr; All Competitions</Link>
            <h1 className="text-3xl font-extrabold mt-1">Ceremony Podium</h1>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {EVENT_SLUGS.map((slug) => (
              <button
                key={slug}
                onClick={() => setSelected(slug)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  selected === slug ? "bg-purple-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {EVENT_LABELS[slug]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 items-end pt-10 min-h-[340px]">
          <div className="rounded-t-2xl border border-slate-700 bg-slate-800/80 p-5 text-center h-52 flex flex-col justify-between">
            <div className="text-3xl">🥈</div>
            <div>
              <div className="font-bold text-lg">{second?.team_name ?? "TBD"}</div>
              <div className="font-mono text-xs text-slate-400">{second?.team_code ?? "—"}</div>
              <div className="font-mono text-sm text-purple-300 mt-1">{second ? formatPrimaryMetric(second) : "—"}</div>
            </div>
          </div>
          <div className="rounded-t-2xl border border-amber-400/60 bg-gradient-to-b from-amber-500/20 to-slate-900 p-5 text-center h-72 flex flex-col justify-between">
            <div className="text-4xl">🥇</div>
            <div>
              <div className="font-extrabold text-xl text-amber-200">{first?.team_name ?? "TBD"}</div>
              <div className="font-mono text-xs text-amber-300/70">{first?.team_code ?? "—"}</div>
              <div className="font-mono text-base font-bold text-white mt-1">{first ? formatPrimaryMetric(first) : "—"}</div>
            </div>
          </div>
          <div className="rounded-t-2xl border border-orange-500/40 bg-slate-800/70 p-5 text-center h-44 flex flex-col justify-between">
            <div className="text-3xl">🥉</div>
            <div>
              <div className="font-bold text-lg">{third?.team_name ?? "TBD"}</div>
              <div className="font-mono text-xs text-slate-400">{third?.team_code ?? "—"}</div>
              <div className="font-mono text-sm text-purple-300 mt-1">{third ? formatPrimaryMetric(third) : "—"}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
