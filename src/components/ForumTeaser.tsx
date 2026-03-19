import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageCircle, Flame, ChevronRight, Users, Plus, Clock, MessageSquare } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";

function timeAgo(date: string) {
  const s = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

function useLatestPosts() {
  return useQuery({
    queryKey: ["forum_posts_teaser"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("forum_posts")
        .select("id, title, content, category, likes_count, comments_count, created_at, anon_name, user_id, image_url")
        .order("created_at", { ascending: false })
        .limit(8);
      if (error) throw error;
      // Get profiles
      const userIds = [...new Set((data || []).map(p => p.user_id).filter(Boolean))];
      let profileMap = new Map<string, { display_name: string | null }>();
      if (userIds.length > 0) {
        const { data: profiles } = await supabase.from("profiles").select("id, display_name").in("id", userIds);
        profileMap = new Map((profiles || []).map(p => [p.id, p]));
      }
      return (data || []).map(p => ({
        ...p,
        display_name: p.user_id ? profileMap.get(p.user_id)?.display_name || "Fan" : p.anon_name || "Anonymous",
      }));
    },
  });
}

function useForumStats() {
  return useQuery({
    queryKey: ["forum_stats"],
    queryFn: async () => {
      const { count: postCount } = await supabase.from("forum_posts").select("*", { count: "exact", head: true });
      const { count: commentCount } = await supabase.from("forum_comments").select("*", { count: "exact", head: true });
      return { posts: postCount || 0, comments: commentCount || 0 };
    },
  });
}

const categoryColors: Record<string, string> = {
  General: "bg-primary/15 text-primary border-primary/30",
  "Match Day": "bg-green-500/15 text-green-600 border-green-500/30",
  Transfers: "bg-blue-500/15 text-blue-500 border-blue-500/30",
  Tactics: "bg-accent/15 text-accent border-accent/30",
  "Fan Stories": "bg-pink-500/15 text-pink-500 border-pink-500/30",
  Memes: "bg-yellow-500/15 text-yellow-600 border-yellow-500/30",
  "Off Topic": "bg-muted text-muted-foreground border-border",
  "Player Spotlights": "bg-purple-500/15 text-purple-500 border-purple-500/30",
  "Fan Ideas": "bg-teal-500/15 text-teal-500 border-teal-500/30",
};

const ForumTeaser = () => {
  const { data: posts } = useLatestPosts();
  const { data: stats } = useForumStats();
  const { user } = useAuth();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  useEffect(() => {
    if (!emblaApi) return;
    const timer = setInterval(() => emblaApi.scrollNext(), 5000);
    return () => clearInterval(timer);
  }, [emblaApi]);

  return (
    <section className="section-padding bg-background overflow-hidden" aria-label="Fan Forum">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="red-line mb-4" />
            <h3 className="font-display text-3xl md:text-4xl text-foreground flex items-center gap-3">
              <MessageCircle className="w-7 h-7 text-primary" />
              Fan Forum
            </h3>
            <p className="text-muted-foreground mt-2 text-sm">Join the conversation — post anonymously or sign in!</p>
          </div>
          <Link to="/forum" className="flex items-center gap-1 text-primary font-display text-sm tracking-wide hover:gap-2 transition-all">
            Enter Forum <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-6 mb-8 flex-wrap"
        >
          <div className="flex items-center gap-2 text-sm">
            <MessageSquare className="w-4 h-4 text-primary" />
            <span className="font-display text-foreground">{stats?.posts || 0}</span>
            <span className="text-muted-foreground">posts</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MessageCircle className="w-4 h-4 text-primary" />
            <span className="font-display text-foreground">{stats?.comments || 0}</span>
            <span className="text-muted-foreground">comments</span>
          </div>
          <Link to="/forum">
            <Button size="sm" className="gradient-ember text-primary-foreground font-display tracking-wider shadow-glow">
              <Plus className="w-4 h-4 mr-1" />
              {user ? "New Post" : "Post Anonymously"}
            </Button>
          </Link>
        </motion.div>

        {/* Posts carousel */}
        {posts && posts.length > 0 ? (
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4">
              {posts.map((post, i) => (
                <motion.div
                  key={post.id}
                  className="flex-[0_0_300px] md:flex-[0_0_360px] min-w-0"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Link to="/forum" className="block premium-card p-5 h-full hover:border-primary/30 transition-all group">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className={`text-[9px] font-display ${categoryColors[post.category] || ""}`}>
                        {post.category}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {timeAgo(post.created_at)}
                      </span>
                    </div>
                    <h4 className="font-display text-base text-foreground line-clamp-1 group-hover:text-primary transition-colors mb-1">
                      {post.title}
                    </h4>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{post.content}</p>
                    {post.image_url && (
                      <img src={post.image_url} alt="" className="rounded-lg w-full h-24 object-cover mb-3" loading="lazy" />
                    )}
                    <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                      <span className="font-display">{post.display_name}</span>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1"><Flame className="w-3 h-3" /> {post.likes_count || 0}</span>
                        <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" /> {post.comments_count || 0}</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="premium-card-static p-12 text-center rounded-2xl"
          >
            <MessageSquare className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
            <p className="font-display text-xl text-foreground mb-2">Be the first to post! 🔥</p>
            <p className="text-muted-foreground mb-6">Start a conversation about FC Dynamo.</p>
            <Link to="/forum">
              <Button className="gradient-ember text-primary-foreground font-display tracking-wider shadow-glow">
                <Plus className="w-4 h-4 mr-1" /> Create First Post
              </Button>
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ForumTeaser;
