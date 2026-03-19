import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type MatchEvent = {
  id: string;
  fixture_id: string;
  minute: number;
  event_type: string;
  player_name: string;
  team: string;
  detail: string | null;
  created_at: string | null;
};

export type MatchCommentary = {
  id: string;
  fixture_id: string;
  minute: number;
  text: string;
  is_key_moment: boolean;
  created_at: string | null;
};

export type MatchStats = {
  id: string;
  fixture_id: string;
  home_possession: number;
  away_possession: number;
  home_shots: number;
  away_shots: number;
  home_shots_on_target: number;
  away_shots_on_target: number;
  home_corners: number;
  away_corners: number;
  home_fouls: number;
  away_fouls: number;
  home_offsides: number;
  away_offsides: number;
  updated_at: string | null;
};

// Get the current live fixture (status = 'live')
export function useLiveFixture() {
  return useQuery({
    queryKey: ["live_fixture"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("fixtures")
        .select("*")
        .eq("status", "live")
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    refetchInterval: 30000,
  });
}

export function useMatchEvents(fixtureId: string | undefined) {
  return useQuery({
    queryKey: ["match_events", fixtureId],
    queryFn: async () => {
      if (!fixtureId) return [];
      const { data, error } = await supabase
        .from("match_events")
        .select("*")
        .eq("fixture_id", fixtureId)
        .order("minute", { ascending: true });
      if (error) throw error;
      return data as MatchEvent[];
    },
    enabled: !!fixtureId,
  });
}

export function useMatchCommentary(fixtureId: string | undefined) {
  return useQuery({
    queryKey: ["match_commentary", fixtureId],
    queryFn: async () => {
      if (!fixtureId) return [];
      const { data, error } = await supabase
        .from("match_commentary")
        .select("*")
        .eq("fixture_id", fixtureId)
        .order("minute", { ascending: false });
      if (error) throw error;
      return data as MatchCommentary[];
    },
    enabled: !!fixtureId,
  });
}

export function useMatchStats(fixtureId: string | undefined) {
  return useQuery({
    queryKey: ["match_stats", fixtureId],
    queryFn: async () => {
      if (!fixtureId) return null;
      const { data, error } = await supabase
        .from("match_stats")
        .select("*")
        .eq("fixture_id", fixtureId)
        .maybeSingle();
      if (error) throw error;
      return data as MatchStats | null;
    },
    enabled: !!fixtureId,
  });
}

// Real-time subscriptions
export function useRealtimeMatch(fixtureId: string | undefined) {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!fixtureId) return;

    const channel = supabase
      .channel(`live-match-${fixtureId}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "fixtures", filter: `id=eq.${fixtureId}` }, () => {
        queryClient.invalidateQueries({ queryKey: ["live_fixture"] });
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "match_events", filter: `fixture_id=eq.${fixtureId}` }, () => {
        queryClient.invalidateQueries({ queryKey: ["match_events", fixtureId] });
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "match_commentary", filter: `fixture_id=eq.${fixtureId}` }, () => {
        queryClient.invalidateQueries({ queryKey: ["match_commentary", fixtureId] });
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "match_stats", filter: `fixture_id=eq.${fixtureId}` }, () => {
        queryClient.invalidateQueries({ queryKey: ["match_stats", fixtureId] });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fixtureId, queryClient]);
}
