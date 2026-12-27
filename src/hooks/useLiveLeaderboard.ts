"use client";

import { useEffect, useState, useCallback } from "react";
import { getBrowserSupabase } from "@/lib/tekron/supabase-browser";
import type { EventSlug, PublicLeaderboardRow } from "@/lib/tekron/types";

export interface EventConfigRow {
  slug: EventSlug;
  display_name: string;
  slot_label: string | null;
  announcement: string | null;
}

export function useLiveLeaderboard(filterEvent?: EventSlug) {
  const [rows, setRows] = useState<PublicLeaderboardRow[]>([]);
  const [configs, setConfigs] = useState<EventConfigRow[]>([]);
  const [status, setStatus] = useState<"live" | "connecting" | "offline">("connecting");

  const fetchSnapshot = useCallback(async () => {
    try {
      const sb = getBrowserSupabase();
      let lbQuery = sb.from("public_leaderboard").select("*");
      if (filterEvent) lbQuery = lbQuery.eq("event_slug", filterEvent);
      const [{ data: lbData }, { data: cfgData }] = await Promise.all([
        lbQuery,
        sb.from("event_configs").select("slug, display_name, slot_label, announcement"),
      ]);
      if (lbData) setRows(lbData as PublicLeaderboardRow[]);
      if (cfgData) setConfigs(cfgData as EventConfigRow[]);
    } catch {
      setStatus("offline");
    }
  }, [filterEvent]);

  useEffect(() => {
    fetchSnapshot();
    const sb = getBrowserSupabase();
    const channel = sb
      .channel(`tekron-lb-${filterEvent ?? "all"}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "event_enrollments" },
        () => fetchSnapshot()
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "event_configs" },
        () => fetchSnapshot()
      )
      .subscribe((state) => {
        if (state === "SUBSCRIBED") setStatus("live");
        else if (state === "CHANNEL_ERROR" || state === "TIMED_OUT") setStatus("offline");
      });

    // 30s safety polling fallback for flaky venue Wi-Fi
    const interval = setInterval(fetchSnapshot, 30_000);
    return () => {
      clearInterval(interval);
      sb.removeChannel(channel);
    };
  }, [fetchSnapshot, filterEvent]);

  return { rows, configs, status, refresh: fetchSnapshot };
}
