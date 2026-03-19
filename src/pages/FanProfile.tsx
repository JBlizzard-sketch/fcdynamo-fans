import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  User, Crown, Star, Shield, MessageSquare, Heart,
  Calendar, Clock, Flame, Target
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { REACTIONS } from "@/components/EmojiReactions";
import AchievementBadges from "@/components/AchievementBadges";
import { type PredictionRow } from "@/hooks/use-predictions";
import { useFixtures } from "@/hooks/use-supabase-data";

const tierConfig: Record<string, { icon: typeof Shield; color: string; label: string; bg: string }> = {
  free: { icon: Shield, color: "text-muted-foreground", label: "Free Member", bg: "from-muted/50 to-muted/30" },
  premium: { icon: Star, color: "text-primary", label: "Premium Member", bg: "from-primary/20 to-primary/5" },
  vip: { icon: Crown, color: "text-accent", label: "VIP Member", bg: "from-accent/20 to-accent/5" },
};

function timeAgo(date: string) {
  const s = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

function usePublicProfile(userId: string | undefined) {
  return useQuery({
    queryKey: ["public_profile", userId],
    queryFn: async () => {
      if (!userId) return null;
      const { data, error } = await supabase
        .from("profiles")
        .select("id, display_name, avatar_url, bio, membership_tier, created_at, favorite_player_id")
        .eq("id", userId)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!userId,
  });
}

function useUserPosts(userId: string | undefined) {
  return useQuery({
    queryKey: ["user_posts", userId],
    queryFn: async () => {
      if (!userId) return [];
      const { data, error } = await supabase
        .from("forum_posts")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(30);
      if (error) throw error;
      return data || [];
    },
    enabled: !!userId,
  });
}

function useUserReactionsReceived(userId: string | undefined) {
  return useQuery({
    queryKey: ["user_reactions_received", userId],
    queryFn: async () => {
      if (!userId) return { total: 0, byType: {} as Record<string, number> };
      // Get all post IDs by this user
      const { data: posts } = await supabase
        .from("forum_posts")
        .select("id")
        .eq("user_id", userId);
      if (!posts || posts.length === 0) return { total: 0, byType: {} as Record<string, number> };
      const postIds = posts.map(p => p.id);
      const { data: reactions, error } = await supabase
        .from("forum_reactions")
        .select("reaction_type")
        .in("post_id", postIds);
      if (error) throw error;
      const byType: Record<string, number> = {};
      for (const r of reactions || []) {
        byType[r.reaction_type] = (byType[r.reaction_type] || 0) + 1;
      }
      const total = (reactions || []).length;
      return { total, byType };
    },
    enabled: !!userId,
  });
}

function useUserFavPlayer(playerId: string | null | undefined) {
  return useQuery({
    queryKey: ["fav_player", playerId],
    queryFn: async () => {
      if (!playerId) return null;
      const { data } = await supabase
        .from("players")
        .select("id, name, number, position, image")
        .eq("id", playerId)
        .maybeSingle();
      return data;
    },
    enabled: !!playerId,
  });
}

function useUserPredictions(userId: string | undefined) {
  return useQuery({
    queryKey: ["user_predictions", userId],
    queryFn: async () => {
      if (!userId) return [];
      const { data, error } = await supabase
        .from("predictions" as any)
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data || []) as unknown as PredictionRow[];
    },
    enabled: !!userId,
  });
}

const FanProfile = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { data: profile, isLoading } = usePublicProfile(id);
  const { data: posts, isLoading: postsLoading } = useUserPosts(id);
  const { data: reactionsData } = useUserReactionsReceived(id);
  const { data: favPlayer } = useUserFavPlayer(profile?.favorite_player_id);
  const { data: userPredictions } = useUserPredictions(id);
  const { data: fixtures } = useFixtures();

  const isOwnProfile = user?.id === id;
  const tier = tierConfig[profile?.membership_tier || "free"];
  const TierIcon = tier.icon;
  const memberSince = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })
    : null;

  if (isLoading) {
    return (
      <main>
        <section className="page-hero">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-secondary to-[#0A0A0A]" />
          <div className="container mx-auto px-4 relative z-10">
            <Skeleton className="w-24 h-24 rounded-2xl" />
            <Skeleton className="h-10 w-60 mt-4" />
          </div>
        </section>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <User className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <h2 className="font-display text-2xl text-foreground">Fan not found</h2>
          <p className="text-muted-foreground mt-2">This profile doesn't exist.</p>
        </div>
      </main>
    );
  }

  return (
    <main>
      {/* Hero */}
      <section className="page-hero">
        <div className="absolute inset-0">
          <div className="w-full h-full bg-gradient-to-br from-[#0A0A0A] via-secondary to-[#0A0A0A]" />
          <div className="absolute inset-0 noise-overlay opacity-40" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="flex items-end gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center overflow-hidden border-2 border-primary/20 shadow-glow">
              {profile.avatar_url ? (
                <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
              ) : (
                <User className="w-12 h-12 text-primary" />
              )}
            </div>
            <div className="pb-1">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="font-display text-4xl md:text-5xl text-primary-foreground text-shadow-hero">
                  {profile.display_name || "Fan"}
                </h1>
                <Badge className={`${tier.bg} bg-gradient-to-r ${tier.color} border-current/20 font-display text-xs gap-1`}>
                  <TierIcon className="w-3 h-3" />
                  {tier.label}
                </Badge>
              </div>
              {memberSince && (
                <p className="text-primary-foreground/40 text-sm flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> Member since {memberSince}
                </p>
              )}
              {profile.bio && (
                <p className="text-primary-foreground/60 mt-2 max-w-md text-sm">{profile.bio}</p>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          >
            <div className="premium-card-static p-4 text-center">
              <MessageSquare className="w-5 h-5 text-primary mx-auto mb-1" />
              <p className="font-display text-2xl text-foreground">{posts?.length || 0}</p>
              <p className="text-xs text-muted-foreground">Posts</p>
            </div>
            <div className="premium-card-static p-4 text-center">
              <Heart className="w-5 h-5 text-primary mx-auto mb-1" />
              <p className="font-display text-2xl text-foreground">{reactionsData?.total || 0}</p>
              <p className="text-xs text-muted-foreground">Reactions Received</p>
            </div>
            <div className="premium-card-static p-4 text-center">
              <Flame className="w-5 h-5 text-primary mx-auto mb-1" />
              <p className="font-display text-2xl text-foreground">
                {reactionsData?.byType?.["fire"] || 0}
              </p>
              <p className="text-xs text-muted-foreground">🔥 Fire Reactions</p>
            </div>
            <div className="premium-card-static p-4 text-center">
              <TierIcon className={`w-5 h-5 ${tier.color} mx-auto mb-1`} />
              <p className="font-display text-lg text-foreground capitalize">{profile.membership_tier || "free"}</p>
              <p className="text-xs text-muted-foreground">Membership</p>
            </div>
          </motion.div>

          {/* Prediction Stats + Badges */}
          {userPredictions && userPredictions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="mb-8"
            >
              <h3 className="font-display text-sm tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                <Target className="w-4 h-4 text-primary" /> PREDICTION ACHIEVEMENTS
              </h3>
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="premium-card-static p-4 text-center">
                  <p className="font-accent text-2xl text-foreground">
                    {userPredictions.reduce((s, p) => s + (p.points_awarded ?? 0), 0)}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-display tracking-wider">POINTS</p>
                </div>
                <div className="premium-card-static p-4 text-center">
                  <p className="font-accent text-2xl text-foreground">{userPredictions.length}</p>
                  <p className="text-[10px] text-muted-foreground font-display tracking-wider">PREDICTIONS</p>
                </div>
                <div className="premium-card-static p-4 text-center">
                  <p className="font-accent text-2xl text-foreground">
                    {userPredictions.filter(p => p.points_awarded === 3).length}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-display tracking-wider">EXACT</p>
                </div>
              </div>
              <AchievementBadges predictions={userPredictions} fixtures={fixtures} compact />
            </motion.div>
          )}

          {/* Favorite Player */}
          {favPlayer && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mb-8"
            >
              <h3 className="font-display text-sm tracking-wider text-muted-foreground mb-3">FAVORITE PLAYER</h3>
              <Link to={`/squad/${favPlayer.id}`} className="premium-card-static p-4 flex items-center gap-4 hover:border-primary/30 transition-all inline-flex">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                  {favPlayer.image ? (
                    <img src={favPlayer.image} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-display text-primary text-lg">
                      {favPlayer.number}
                    </div>
                  )}
                </div>
                <div>
                  <p className="font-display text-foreground">{favPlayer.name}</p>
                  <p className="text-xs text-muted-foreground">#{favPlayer.number} · {favPlayer.position}</p>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Reaction breakdown */}
          {reactionsData && reactionsData.total > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <h3 className="font-display text-sm tracking-wider text-muted-foreground mb-3">REACTIONS BREAKDOWN</h3>
              <div className="flex gap-3 flex-wrap">
                {REACTIONS.map(r => {
                  const count = reactionsData.byType[r.type] || 0;
                  if (count === 0) return null;
                  return (
                    <div key={r.type} className="premium-card-static px-4 py-3 flex items-center gap-2">
                      <span className="text-xl">{r.emoji}</span>
                      <span className="font-display text-lg text-foreground">{count}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Posts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <h3 className="font-display text-sm tracking-wider text-muted-foreground mb-3">
              {isOwnProfile ? "YOUR POSTS" : "POSTS"}
            </h3>
            {postsLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map(i => <Skeleton key={i} className="h-24 rounded-2xl" />)}
              </div>
            ) : !posts || posts.length === 0 ? (
              <div className="premium-card-static p-8 text-center rounded-2xl">
                <MessageSquare className="w-12 h-12 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-muted-foreground">
                  {isOwnProfile ? "You haven't posted yet." : "No posts yet."}
                </p>
                {isOwnProfile && (
                  <Link to="/forum" className="text-primary text-sm hover:underline mt-2 inline-block">
                    Go to the forum →
                  </Link>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {posts.map((post, i) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.03 }}
                  >
                    <Link
                      to="/forum"
                      className="premium-card-static p-4 block hover:border-primary/30 transition-all"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-[10px] font-display">{post.category}</Badge>
                        <span className="text-[10px] text-muted-foreground">
                          <Clock className="w-3 h-3 inline mr-0.5" />
                          {timeAgo(post.created_at || "")}
                        </span>
                      </div>
                      <h4 className="font-display text-foreground line-clamp-1">{post.title}</h4>
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{post.content}</p>
                      {post.image_url && (
                        <img src={post.image_url} alt="" className="mt-2 rounded-lg max-h-32 object-cover w-full" />
                      )}
                      <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                        <span>❤️ {post.likes_count || 0}</span>
                        <span>💬 {post.comments_count || 0}</span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Own profile link to edit */}
          {isOwnProfile && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 text-center"
            >
              <Link to="/membership" className="text-primary text-sm hover:underline font-display tracking-wider">
                Edit Profile & Membership →
              </Link>
            </motion.div>
          )}
        </div>
      </section>
    </main>
  );
};

export default FanProfile;
