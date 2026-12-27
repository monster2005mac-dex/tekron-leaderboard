"use client";

import Link from "next/link";
import { useLiveLeaderboard } from "@/hooks/useLiveLeaderboard";
import { ConnectionPill } from "@/components/tekron/ConnectionPill";
import { computeOverallStandings } from "@/lib/tekron/ranking";

export default function OverallStandingsPage() {
  const { rows, status } = useLiveLeaderboard();
  const standings = computeOverallStandings(rows);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <div className="mx-auto max-w-5xl space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <Link href="/" className="text-xs font-semibold text-purple-400 hover:underline">&larr; All Competitions</Link>
            <h1 className="text-3xl font-extrabold mt-1">Overall Championship Standings</h1>
          </div>
          <ConnectionPill status={status} />
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-800/80 text-xs uppercase text-slate-400">
              <tr>
                <th className="px-4 py-3 w-12">#</th>
                <th className="px-4 py-3">Team</th>
                <th className="px-4 py-3 text-right">Events</th>
                <th className="px-4 py-3 text-right">Total Pts</th>
              </tr>
            </thead>
            <tbody>
              {standings.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-400 text-xs">
                    No ranked runs recorded yet.
                  </td>
                </tr>
              ) : (
                standings.map((s, idx) => (
                  <tr key={s.team_code} className="border-t border-slate-800">
                    <td className="px-4 py-3 font-mono font-bold">{idx + 1}</td>
                    <td className="px-4 py-3">
                      <Link href={`/team/${s.team_code}`} className="font-semibold hover:text-purple-300">
                        {s.team_name}
                      </Link>
                      <div className="font-mono text-xs text-slate-400">{s.team_code}</div>
                    </td>
                    <td className="px-4 py-3 text-right font-mono">{s.events_played}</td>
                    <td className="px-4 py-3 text-right font-mono font-bold text-purple-300">{s.total_points}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
