import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export type Profile = {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  favorite_player_id: string | null;
  phone: string | null;
  bio: string | null;
  membership_tier: string;
  membership_expires_at: string | null;
  created_at: string | null;
  updated_at: string | null;
};

export type MemberContent = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string | null;
  category: string;
  required_tier: string;
  published: boolean;
  created_at: string | null;
  updated_at: string | null;
};

export function useProfile() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["profile", user?.id],
    queryFn: async () => {
      if (!user) return null;
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();
      if (error) throw error;
      return data as Profile | null;
    },
    enabled: !!user,
  });
}

export function useMemberContent() {
  return useQuery({
    queryKey: ["member_content"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("member_content")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as MemberContent[];
    },
  });
}

export async function updateProfile(userId: string, updates: Partial<Profile>) {
  const { error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("id", userId);
  return !error;
}
