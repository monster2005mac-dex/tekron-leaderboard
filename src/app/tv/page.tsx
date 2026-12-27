"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useLiveLeaderboard } from "@/hooks/useLiveLeaderboard";
import { ConnectionPill } from "@/components/tekron/ConnectionPill";
import { LeaderboardTable } from "@/components/tekron/LeaderboardTable";
import { EVENT_LABELS, EVENT_SLUGS, type EventSlug } from "@/lib/tekron/types";

function TvKioskInner() {
  const params = useSearchParams();
  const rotateSec = Math.max(5, Number(params.get("rotate") ?? 15));
  const fixedEvent = params.get("event") as EventSlug | "all" | null;
  const { rows, status } = useLiveLeaderboard();
  const [slideIdx, setSlideIdx] = useState(0); // 0 = All 5 Grid, 1..5 = zoomed event

  useEffect(() => {
    if (fixedEvent && fixedEvent !== "all") return;
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % (EVENT_SLUGS.length + 1));
    }, rotateSec * 1000);
    return () => clearInterval(id);
  }, [rotateSec, fixedEvent]);

  const activeEvent: EventSlug | null =
    fixedEvent && fixedEvent !== "all"
      ? fixedEvent
      : slideIdx === 0
        ? null
        : EVENT_SLUGS[slideIdx - 1];

  return (
    <div className="h-screen w-screen overflow-hidden bg-slate-950 text-slate-100 flex flex-col p-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-purple-400">
            TEKRON 3.0 &bull; LIVE WALLBOARD
          </div>
          <h1 className="text-3xl font-black tracking-tight">
            {activeEvent ? EVENT_LABELS[activeEvent] : "All 5 Competitions"}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <ConnectionPill status={status} />
          <span className="font-mono text-xs text-slate-400">AUTO-ROTATE {rotateSec}s</span>
        </div>
      </div>

      {activeEvent ? (
        <div className="flex-1 overflow-hidden">
          <LeaderboardTable
            eventSlug={activeEvent}
            rows={rows.filter((r) => r.event_slug === activeEvent)}
          />
        </div>
      ) : (
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-5 gap-4 overflow-hidden">
          {EVENT_SLUGS.map((slug) => (
            <div key={slug} className="space-y-2">
              <div className="text-sm font-extrabold uppercase tracking-wider text-purple-300">
                {EVENT_LABELS[slug]}
              </div>
              <LeaderboardTable
                eventSlug={slug}
                rows={rows.filter((r) => r.event_slug === slug)}
                compact
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function TvPage() {
  return (
    <Suspense fallback={<div className="h-screen bg-slate-950" />}>
      <TvKioskInner />
    </Suspense>
  );
}
