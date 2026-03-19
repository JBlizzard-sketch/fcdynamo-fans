import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

function useAdminCrud<T extends { id?: string }>(table: string, queryKey: string) {
  const qc = useQueryClient();

  const upsert = useMutation({
    mutationFn: async (item: T) => {
      const { id, ...rest } = item as any;
      if (id) {
        const { error } = await supabase.from(table as any).update(rest).eq("id", id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from(table as any).insert(rest);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [queryKey] });
      toast({ title: "Saved successfully" });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from(table as any).delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [queryKey] });
      toast({ title: "Deleted successfully" });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  return { upsert, remove };
}

export function usePlayersCrud() { return useAdminCrud("players", "players"); }
export function useFixturesCrud() { return useAdminCrud("fixtures", "fixtures"); }
export function useNewsCrud() { return useAdminCrud("news", "news"); }
export function useProductsCrud() { return useAdminCrud("products", "products"); }
export function useStandingsCrud() { return useAdminCrud("standings", "standings"); }
export function useGalleryCrud() { return useAdminCrud("gallery", "gallery"); }
