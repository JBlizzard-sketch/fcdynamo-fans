import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

const REACTIONS = [
  { type: "like", emoji: "❤️" },
  { type: "fire", emoji: "🔥" },
  { type: "goal", emoji: "⚽" },
  { type: "strong", emoji: "💪" },
  { type: "laugh", emoji: "😂" },
];

type ReactionCounts = Record<string, number>;
type UserReactionMap = Record<string, string[]>; // postId -> reaction_types[]

export function useAllReactions() {
  return useQuery({
    queryKey: ["forum_all_reactions"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("forum_reactions")
        .select("post_id, reaction_type");
      if (error) throw error;
      const counts: Record<string, ReactionCounts> = {};
      for (const r of data || []) {
        if (!counts[r.post_id]) counts[r.post_id] = {};
        counts[r.post_id][r.reaction_type] = (counts[r.post_id][r.reaction_type] || 0) + 1;
      }
      return counts;
    },
  });
}

export function useUserReactionMap(userId: string | undefined) {
  return useQuery({
    queryKey: ["forum_user_reactions", userId],
    queryFn: async () => {
      if (!userId) return {};
      const { data, error } = await supabase
        .from("forum_reactions")
        .select("post_id, reaction_type")
        .eq("user_id", userId);
      if (error) throw error;
      const map: UserReactionMap = {};
      for (const r of data || []) {
        if (!map[r.post_id]) map[r.post_id] = [];
        map[r.post_id].push(r.reaction_type);
      }
      return map;
    },
    enabled: !!userId,
  });
}

type Props = {
  postId: string;
  reactionCounts: ReactionCounts;
  userReactions: string[];
  compact?: boolean;
};

export function EmojiReactions({ postId, reactionCounts, userReactions, compact = false }: Props) {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [showPicker, setShowPicker] = useState(false);

  const toggleReaction = useMutation({
    mutationFn: async (type: string) => {
      if (!user) throw new Error("Must be logged in");
      const hasReaction = userReactions.includes(type);
      if (hasReaction) {
        const { error } = await supabase
          .from("forum_reactions")
          .delete()
          .eq("post_id", postId)
          .eq("user_id", user.id)
          .eq("reaction_type", type);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("forum_reactions")
          .insert({ post_id: postId, user_id: user.id, reaction_type: type });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["forum_all_reactions"] });
      qc.invalidateQueries({ queryKey: ["forum_user_reactions"] });
      qc.invalidateQueries({ queryKey: ["forum_posts"] });
    },
  });

  const totalCount = Object.values(reactionCounts).reduce((a, b) => a + b, 0);
  // Active reactions sorted by count
  const activeReactions = REACTIONS.filter(r => (reactionCounts[r.type] || 0) > 0)
    .sort((a, b) => (reactionCounts[b.type] || 0) - (reactionCounts[a.type] || 0));

  if (compact) {
    return (
      <div className="flex items-center gap-1.5 relative">
        {/* Show top reactions as mini pills */}
        {activeReactions.slice(0, 3).map(r => (
          <button
            key={r.type}
            onClick={(e) => { e.stopPropagation(); user && toggleReaction.mutate(r.type); }}
            className={`flex items-center gap-0.5 text-xs px-1.5 py-0.5 rounded-full transition-all ${
              userReactions.includes(r.type)
                ? "bg-primary/15 ring-1 ring-primary/30"
                : "bg-muted/50 hover:bg-muted"
            }`}
          >
            <span className="text-[11px]">{r.emoji}</span>
            <span className="text-[10px] text-muted-foreground">{reactionCounts[r.type]}</span>
          </button>
        ))}
        {totalCount === 0 && (
          <button
            onClick={(e) => { e.stopPropagation(); user && toggleReaction.mutate("like"); }}
            className="flex items-center gap-0.5 text-xs px-1.5 py-0.5 rounded-full bg-muted/50 hover:bg-muted text-muted-foreground transition-all"
          >
            <span className="text-[11px]">❤️</span>
          </button>
        )}
        {/* Plus button to open picker */}
        <button
          onClick={(e) => { e.stopPropagation(); setShowPicker(!showPicker); }}
          className="w-5 h-5 rounded-full bg-muted/50 hover:bg-muted flex items-center justify-center text-[10px] text-muted-foreground transition-all"
        >
          +
        </button>
        <AnimatePresence>
          {showPicker && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute bottom-full left-0 mb-1 flex gap-1 bg-card border border-border rounded-xl px-2 py-1.5 shadow-lg z-50"
              onClick={(e) => e.stopPropagation()}
            >
              {REACTIONS.map(r => (
                <button
                  key={r.type}
                  onClick={() => { toggleReaction.mutate(r.type); setShowPicker(false); }}
                  className={`text-lg hover:scale-125 transition-transform p-0.5 rounded ${
                    userReactions.includes(r.type) ? "bg-primary/15" : ""
                  }`}
                >
                  {r.emoji}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Full size (detail view)
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {REACTIONS.map(r => {
        const count = reactionCounts[r.type] || 0;
        const active = userReactions.includes(r.type);
        return (
          <button
            key={r.type}
            onClick={() => user && toggleReaction.mutate(r.type)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-all ${
              active
                ? "bg-primary/10 ring-1 ring-primary/30 text-foreground"
                : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <span>{r.emoji}</span>
            {count > 0 && <span className="text-xs font-display">{count}</span>}
          </button>
        );
      })}
    </div>
  );
}

export { REACTIONS };
export type { ReactionCounts, UserReactionMap };
