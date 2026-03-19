import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

// ============ PLAYERS ============
export type PlayerRow = {
  id: string;
  name: string;
  position: string;
  number: number;
  nationality: string | null;
  dob: string | null;
  height: string | null;
  bio: string;
  highlight: string | null;
  goals: number;
  assists: number;
  appearances: number;
  clean_sheets: number;
  badges: string[];
  nickname: string | null;
  image: string | null;
  is_key_player: boolean;
};

export function usePlayers() {
  return useQuery({
    queryKey: ["players"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("players")
        .select("*")
        .order("number");
      if (error) throw error;
      return data as PlayerRow[];
    },
  });
}

// ============ FIXTURES ============
export type FixtureRow = {
  id: string;
  match_number: number | null;
  date: string;
  time: string;
  home_team: string;
  away_team: string;
  competition: string;
  venue: string;
  score: string | null;
  pen_score: string | null;
  note: string | null;
  status: string;
  season: string;
};

export function useFixtures() {
  return useQuery({
    queryKey: ["fixtures"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("fixtures")
        .select("*")
        .order("date", { ascending: false });
      if (error) throw error;
      return data as FixtureRow[];
    },
  });
}

// ============ MATCH REPORTS ============
export type MatchReportRow = {
  id: string;
  fixture_id: string;
  headline: string;
  narrative: string;
  key_events: { minute: string; event: string; highlight?: boolean }[];
  fan_reaction: string | null;
  badges: string[];
  image: string | null;
};

export function useMatchReports() {
  return useQuery({
    queryKey: ["match_reports"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("match_reports")
        .select("*");
      if (error) throw error;
      return data as unknown as MatchReportRow[];
    },
  });
}

// ============ STANDINGS ============
export type StandingRow = {
  id: string;
  team: string;
  position: number;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goals_for: number;
  goals_against: number;
  goal_difference: number;
  points: number;
  season: string;
};

export function useStandings() {
  return useQuery({
    queryKey: ["standings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("standings")
        .select("*")
        .order("position");
      if (error) throw error;
      return data as StandingRow[];
    },
  });
}

// ============ NEWS ============
export type NewsRow = {
  id: string;
  title: string;
  excerpt: string;
  content: string | null;
  date: string;
  category: string;
  image: string | null;
  is_hot: boolean;
};

export function useNews() {
  return useQuery({
    queryKey: ["news"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as NewsRow[];
    },
  });
}

// ============ GALLERY ============
export type GalleryRow = {
  id: string;
  src: string;
  alt: string;
  span: string | null;
  category: string | null;
  sort_order: number;
};

export function useGallery() {
  return useQuery({
    queryKey: ["gallery"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("gallery")
        .select("*")
        .order("sort_order");
      if (error) throw error;
      return data as GalleryRow[];
    },
  });
}

// ============ PRODUCTS ============
export type ProductRow = {
  id: string;
  name: string;
  price: number;
  description: string | null;
  image: string | null;
  badge: string | null;
  category: string | null;
  in_stock: boolean;
  sort_order: number;
};

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("sort_order");
      if (error) throw error;
      return data as ProductRow[];
    },
  });
}

// ============ SETTINGS ============
export function useSetting(key: string) {
  return useQuery({
    queryKey: ["settings", key],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("settings")
        .select("value")
        .eq("key", key)
        .single();
      if (error) throw error;
      return data?.value as string;
    },
  });
}

// ============ TICKETS (for verification) ============
export async function verifyTicket(ticketId: string) {
  const { data, error } = await supabase
    .from("tickets")
    .select("*")
    .eq("ticket_id", ticketId)
    .single();
  if (error) return { success: false, message: "❌ Ticket not found", ticketId };
  if (data.status === "used")
    return { success: false, message: "⚠️ Already Redeemed — Entry Denied", ticketId, ...data };
  if (data.status === "cancelled")
    return { success: false, message: "❌ Ticket Cancelled", ticketId, ...data };
  return { success: true, message: "✅ Ticket Valid — Welcome to Mkapa!", ticketId, ...data };
}

export async function redeemTicket(ticketId: string) {
  const { error } = await supabase
    .from("tickets")
    .update({ status: "used" as any, redeemed_at: new Date().toISOString() })
    .eq("ticket_id", ticketId);
  return !error;
}

// ============ HOME FIXTURES (for upcoming widget) ============
export function useHomeFixtures() {
  return useQuery({
    queryKey: ["home_fixtures"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("fixtures")
        .select("*")
        .eq("home_team", "FC Dynamo")
        .is("score", null)
        .order("date");
      if (error) throw error;
      return data as FixtureRow[];
    },
  });
}
