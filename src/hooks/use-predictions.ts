import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";

const GUEST_ID_KEY = "dynamo_guest_id";

export function getGuestId(): string {
  let id = localStorage.getItem(GUEST_ID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(GUEST_ID_KEY, id);
  }
  return id;
}

export type PredictionRow = {
  id: string;
  fixture_id: string;
  user_id: string | null;
  guest_id: string | null;
  predicted_home: number;
  predicted_away: number;
  points_awarded: number | null;
  created_at: string;
};

export function usePredictions(fixtureId?: string) {
  const { user } = useAuth();
  const guestId = getGuestId();

  return useQuery({
    queryKey: ["predictions", fixtureId, user?.id || guestId],
    queryFn: async () => {
      let query = supabase.from("predictions" as any).select("*");
      if (fixtureId) query = query.eq("fixture_id", fixtureId);

      if (user) {
        query = query.eq("user_id", user.id);
      } else {
        query = query.eq("guest_id", guestId);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as unknown as PredictionRow[];
    },
  });
}

export function useMyPrediction(fixtureId: string) {
  const { data: predictions } = usePredictions(fixtureId);
  return predictions?.[0] ?? null;
}

export function useAllMyPredictions() {
  const { user } = useAuth();
  const guestId = getGuestId();

  return useQuery({
    queryKey: ["all_predictions", user?.id || guestId],
    queryFn: async () => {
      let query = supabase.from("predictions" as any).select("*");
      if (user) {
        query = query.eq("user_id", user.id);
      } else {
        query = query.eq("guest_id", guestId);
      }
      const { data, error } = await query.order("created_at", { ascending: false });
      if (error) throw error;
      return data as unknown as PredictionRow[];
    },
  });
}

export function useUpsertPrediction() {
  const qc = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async ({
      fixtureId,
      predictedHome,
      predictedAway,
      existingId,
    }: {
      fixtureId: string;
      predictedHome: number;
      predictedAway: number;
      existingId?: string;
    }) => {
      if (existingId) {
        const { error } = await supabase
          .from("predictions" as any)
          .update({
            predicted_home: predictedHome,
            predicted_away: predictedAway,
          } as any)
          .eq("id", existingId);
        if (error) throw error;
      } else {
        const row: any = {
          fixture_id: fixtureId,
          predicted_home: predictedHome,
          predicted_away: predictedAway,
        };
        if (user) {
          row.user_id = user.id;
        } else {
          row.guest_id = getGuestId();
        }
        const { error } = await supabase.from("predictions" as any).insert(row);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["predictions"] });
      qc.invalidateQueries({ queryKey: ["all_predictions"] });
    },
  });
}

export type LeaderboardEntry = {
  user_id: string;
  display_name: string;
  avatar_url: string | null;
  total_points: number;
  prediction_count: number;
  exact_scores: number;
};

export function useLeaderboard(season = "2025/26") {
  return useQuery({
    queryKey: ["prediction_leaderboard", season],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_prediction_leaderboard", {
        p_season: season,
      });
      if (error) throw error;
      return (data ?? []) as LeaderboardEntry[];
    },
  });
}

export function useClaimGuestPredictions() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const guestId = localStorage.getItem(GUEST_ID_KEY);
      if (!guestId) return 0;
      const { data, error } = await supabase.rpc("claim_guest_predictions", {
        p_guest_id: guestId,
      });
      if (error) throw error;
      return data as number;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["predictions"] });
      qc.invalidateQueries({ queryKey: ["all_predictions"] });
      qc.invalidateQueries({ queryKey: ["prediction_leaderboard"] });
    },
  });
}
