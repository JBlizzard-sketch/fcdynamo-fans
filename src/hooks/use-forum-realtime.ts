import { useEffect, useState, useCallback, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

type PresenceState = {
  user_id: string | null;
  display_name: string;
  typing_in?: string | null; // post_id they're typing in
  joined_at: string;
};

export function useForumRealtime(viewPostId: string | null) {
  const qc = useQueryClient();
  const { user } = useAuth();
  const [onlineCount, setOnlineCount] = useState(0);
  const [onlineUsers, setOnlineUsers] = useState<PresenceState[]>([]);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  useEffect(() => {
    const uniqueKey = user?.id || `anon-${Math.random().toString(36).slice(2, 10)}`;

    const channel = supabase
      .channel("forum-realtime", {
        config: { presence: { key: uniqueKey } },
      })
      // DB changes
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "forum_posts" },
        () => qc.invalidateQueries({ queryKey: ["forum_posts"] })
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "forum_reactions" },
        () => {
          qc.invalidateQueries({ queryKey: ["forum_posts"] });
          qc.invalidateQueries({ queryKey: ["forum_all_reactions"] });
          qc.invalidateQueries({ queryKey: ["forum_user_reactions"] });
        }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "forum_comments" },
        () => {
          qc.invalidateQueries({ queryKey: ["forum_posts"] });
          if (viewPostId) {
            qc.invalidateQueries({ queryKey: ["forum_comments", viewPostId] });
          }
        }
      )
      // Presence sync
      .on("presence", { event: "sync" }, () => {
        const state = channel.presenceState<PresenceState>();
        const users: PresenceState[] = [];
        Object.values(state).forEach((presences) => {
          presences.forEach((p: any) => users.push(p));
        });
        setOnlineCount(users.length);
        setOnlineUsers(users);
      })
      .subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await channel.track({
            user_id: user?.id || null,
            display_name: user?.email?.split("@")[0] || "Anonymous",
            typing_in: null,
            joined_at: new Date().toISOString(),
          } satisfies PresenceState);
        }
      });

    channelRef.current = channel;

    return () => {
      supabase.removeChannel(channel);
      channelRef.current = null;
    };
  }, [qc, viewPostId, user]);

  // Derive typing users for the current post
  useEffect(() => {
    if (!viewPostId) {
      setTypingUsers([]);
      return;
    }
    const typers = onlineUsers
      .filter(
        (u) =>
          u.typing_in === viewPostId &&
          u.user_id !== (user?.id || null)
      )
      .map((u) => u.display_name);
    setTypingUsers(typers);
  }, [onlineUsers, viewPostId, user]);

  const setTyping = useCallback(
    (postId: string | null) => {
      const channel = channelRef.current;
      if (!channel) return;
      channel.track({
        user_id: user?.id || null,
        display_name: user?.email?.split("@")[0] || "Anonymous",
        typing_in: postId,
        joined_at: new Date().toISOString(),
      } satisfies PresenceState);
    },
    [user]
  );

  return { onlineCount, typingUsers, setTyping };
}
