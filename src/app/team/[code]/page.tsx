"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useLiveLeaderboard } from "@/hooks/useLiveLeaderboard";
import { formatPrimaryMetric } from "@/lib/tekron/ranking";
import { EVENT_LABELS } from "@/lib/tekron/types";

export default function TeamLookupPage() {
  const params = useParams<{ code: string }>();
  const code = String(params.code ?? "").toUpperCase();
  const { rows } = useLiveLeaderboard();
  const teamRows = rows.filter((r) => r.team_code.toUpperCase() === code);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <div className="mx-auto max-w-3xl space-y-5">
        <Link href="/" className="text-xs font-semibold text-purple-400 hover:underline">&larr; All Competitions</Link>
        <div>
          <div className="font-mono text-sm text-purple-400">{code}</div>
          <h1 className="text-3xl font-extrabold">{teamRows[0]?.team_name ?? "Team Lookup"}</h1>
          <p className="text-xs text-slate-400 mt-1">Zero-PII public cross-event summary.</p>
        </div>

        {teamRows.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-sm text-slate-400">
            No enrollments found for team code <code>{code}</code>.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {teamRows.map((r) => (
              <div key={r.enrollment_id} className="rounded-xl border border-slate-800 bg-slate-900 p-5 flex items-center justify-between">
                <div>
                  <div className="font-bold text-lg">{EVENT_LABELS[r.event_slug]}</div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Check-in: {r.checked_in ? "Checked In" : "Pending"} &bull; Inspection: {r.inspection}
                  </div>
                </div>
                <div className="font-mono text-lg font-bold text-purple-300">{formatPrimaryMetric(r)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
