import { useState, useRef, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  MessageCircle, Send, Plus, Pin,
  Clock, User, Flame, Trash2, MessageSquare, ImageIcon, Shield, PinOff, Eye, Users, Wifi
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useForumRealtime } from "@/hooks/use-forum-realtime";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { EmojiReactions, useAllReactions, useUserReactionMap } from "@/components/EmojiReactions";

const categories = ["General", "Match Day", "Transfers", "Tactics", "Off Topic", "Fan Stories", "Memes", "Player Spotlights", "Fan Ideas"];

type ForumPost = {
  id: string;
  user_id: string | null;
  anon_name: string | null;
  title: string;
  content: string;
  category: string;
  image_url: string | null;
  likes_count: number;
  comments_count: number;
  is_pinned: boolean;
  created_at: string;
  profiles?: { display_name: string | null; avatar_url: string | null; membership_tier: string | null } | null;
};

type ForumComment = {
  id: string;
  post_id: string;
  user_id: string | null;
  anon_name: string | null;
  content: string;
  created_at: string;
  profiles?: { display_name: string | null; avatar_url: string | null } | null;
};

function usePosts(category: string, sort: string) {
  return useQuery({
    queryKey: ["forum_posts", category, sort],
    queryFn: async () => {
      let query = supabase.from("forum_posts").select("*");
      if (category !== "All") query = query.eq("category", category);
      if (sort === "hot") query = query.order("likes_count", { ascending: false });
      else if (sort === "latest") query = query.order("created_at", { ascending: false });
      else query = query.order("comments_count", { ascending: false });
      query = query.order("is_pinned", { ascending: false });
      const { data, error } = await query.limit(50);
      if (error) throw error;
      const userIds = [...new Set((data || []).map(p => p.user_id).filter(Boolean))];
      let profileMap = new Map();
      if (userIds.length > 0) {
        const { data: profiles } = await supabase.from("profiles").select("id, display_name, avatar_url, membership_tier").in("id", userIds);
        profileMap = new Map((profiles || []).map(p => [p.id, p]));
      }
      return (data || []).map(p => ({ ...p, profiles: p.user_id ? profileMap.get(p.user_id) || null : null })) as ForumPost[];
    },
  });
}

function useComments(postId: string | null) {
  return useQuery({
    queryKey: ["forum_comments", postId],
    queryFn: async () => {
      if (!postId) return [];
      const { data, error } = await supabase
        .from("forum_comments")
        .select("*")
        .eq("post_id", postId)
        .order("created_at", { ascending: true });
      if (error) throw error;
      const userIds = [...new Set((data || []).map(c => c.user_id).filter(Boolean))];
      let profileMap = new Map();
      if (userIds.length > 0) {
        const { data: profiles } = await supabase.from("profiles").select("id, display_name, avatar_url").in("id", userIds);
        profileMap = new Map((profiles || []).map(p => [p.id, p]));
      }
      return (data || []).map(c => ({ ...c, profiles: c.user_id ? profileMap.get(c.user_id) || null : null })) as ForumComment[];
    },
    enabled: !!postId,
  });
}

function useIsAdmin() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["user-role", user?.id],
    queryFn: async () => {
      const { data } = await supabase.rpc("has_role", { _user_id: user!.id, _role: "admin" });
      return data as boolean;
    },
    enabled: !!user,
  });
}

function timeAgo(date: string) {
  const s = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

const tierBadge = (tier: string | null) => {
  if (tier === "vip") return <Badge className="text-[9px] bg-accent/20 text-accent border-accent/30">VIP</Badge>;
  if (tier === "premium") return <Badge className="text-[9px] bg-primary/20 text-primary border-primary/30">PRO</Badge>;
  return null;
};

function getDisplayName(post: { user_id: string | null; anon_name: string | null; profiles?: { display_name: string | null } | null }) {
  if (post.user_id && post.profiles?.display_name) return post.profiles.display_name;
  if (post.anon_name) return post.anon_name;
  return "Anonymous Fan";
}

const Forum = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const qc = useQueryClient();
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("latest");
  const [showNewPost, setShowNewPost] = useState(false);
  const [viewPostId, setViewPostId] = useState<string | null>(null);
  const [newComment, setNewComment] = useState("");
  const [anonName, setAnonName] = useState("");

  const { data: posts, isLoading } = usePosts(category, sort);
  const { data: comments, isLoading: commentsLoading } = useComments(viewPostId);
  const { data: allReactions } = useAllReactions();
  const { data: userReactionMap } = useUserReactionMap(user?.id);
  const { data: isAdmin } = useIsAdmin();

  const { onlineCount, typingUsers, setTyping } = useForumRealtime(viewPostId);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCommentChange = useCallback((value: string) => {
    setNewComment(value);
    if (viewPostId) {
      setTyping(viewPostId);
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => setTyping(null), 2000);
    }
  }, [viewPostId, setTyping]);

  const viewPost = posts?.find(p => p.id === viewPostId);

  const [postForm, setPostForm] = useState({ title: "", content: "", category: "General", image_url: null as string | null, anon_name: "" });

  const createPost = useMutation({
    mutationFn: async () => {
      if (user) {
        const { error } = await supabase.from("forum_posts").insert({
          user_id: user.id,
          title: postForm.title,
          content: postForm.content,
          category: postForm.category,
          image_url: postForm.image_url,
        } as any);
        if (error) throw error;
      } else {
        // Anonymous post
        if (!postForm.anon_name || postForm.anon_name.length < 2) throw new Error("Display name must be at least 2 characters");
        const { error } = await supabase.from("forum_posts").insert({
          user_id: null,
          anon_name: postForm.anon_name,
          title: postForm.title,
          content: postForm.content,
          category: postForm.category,
          image_url: postForm.image_url,
        } as any);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["forum_posts"] });
      setShowNewPost(false);
      setPostForm({ title: "", content: "", category: "General", image_url: null, anon_name: "" });
      toast({ title: "Post published! 🔥" });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const addComment = useMutation({
    mutationFn: async () => {
      if (!viewPostId) throw new Error("No post selected");
      if (user) {
        const { error } = await supabase.from("forum_comments").insert({
          post_id: viewPostId,
          user_id: user.id,
          content: newComment,
        } as any);
        if (error) throw error;
      } else {
        if (!anonName || anonName.length < 2) throw new Error("Display name required (2+ chars)");
        const { error } = await supabase.from("forum_comments").insert({
          post_id: viewPostId,
          user_id: null,
          anon_name: anonName,
          content: newComment,
        } as any);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["forum_comments", viewPostId] });
      qc.invalidateQueries({ queryKey: ["forum_posts"] });
      setNewComment("");
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const deletePost = useMutation({
    mutationFn: async (postId: string) => {
      const { error } = await supabase.from("forum_posts").delete().eq("id", postId);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["forum_posts"] });
      setViewPostId(null);
      toast({ title: "Post deleted" });
    },
  });

  const deleteComment = useMutation({
    mutationFn: async (commentId: string) => {
      const { error } = await supabase.from("forum_comments").delete().eq("id", commentId);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["forum_comments", viewPostId] });
      qc.invalidateQueries({ queryKey: ["forum_posts"] });
      toast({ title: "Comment deleted" });
    },
  });

  const togglePin = useMutation({
    mutationFn: async ({ postId, pinned }: { postId: string; pinned: boolean }) => {
      const { error } = await supabase.from("forum_posts").update({ is_pinned: pinned } as any).eq("id", postId);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["forum_posts"] });
      toast({ title: "Post updated" });
    },
  });

  // Category counts
  const categoryCounts = posts ? categories.reduce((acc, c) => {
    acc[c] = posts.filter(p => p.category === c).length;
    return acc;
  }, {} as Record<string, number>) : {};

  const canDeletePost = (post: ForumPost) => isAdmin || (user && post.user_id === user.id);
  const canDeleteComment = (comment: ForumComment) => isAdmin || (user && comment.user_id === user.id);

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
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="red-line-wide" />
              <span className="font-accent text-primary text-sm tracking-[0.3em]">FAN ZONE</span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl text-primary-foreground text-shadow-hero leading-[0.9]">
              The <span className="text-gradient-ember">Forum</span>
            </h1>
            <p className="text-primary-foreground/50 mt-4 text-lg max-w-lg">
              Speak your mind. Debate tactics. Celebrate victories. Post anonymously or sign in for full features.
            </p>
            {onlineCount > 0 && (
              <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </span>
                <Users className="w-3.5 h-3.5 text-primary-foreground/60" />
                <span className="text-sm font-display text-primary-foreground/70 tracking-wider">
                  {onlineCount} online now
                </span>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 relative">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2 flex-wrap">
              {["All", ...categories].map(c => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-4 py-2 rounded-full text-xs font-display tracking-wider transition-all ${
                    category === c
                      ? "bg-primary text-primary-foreground shadow-glow"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {c}
                  {c !== "All" && categoryCounts[c] ? (
                    <span className="ml-1.5 text-[9px] opacity-70">({categoryCounts[c]})</span>
                  ) : null}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <div className="flex bg-muted/50 rounded-lg p-1">
                {[
                  { key: "latest", icon: Clock, label: "Latest" },
                  { key: "hot", icon: Flame, label: "Hot" },
                  { key: "discussed", icon: MessageCircle, label: "Discussed" },
                ].map(s => (
                  <button
                    key={s.key}
                    onClick={() => setSort(s.key)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-display transition-all ${
                      sort === s.key ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
                    }`}
                  >
                    <s.icon className="w-3.5 h-3.5" />
                    {s.label}
                  </button>
                ))}
              </div>
              <Button onClick={() => setShowNewPost(true)} className="gradient-ember text-primary-foreground font-display tracking-wider shadow-glow">
                <Plus className="w-4 h-4 mr-1" /> {user ? "New Post" : "Post Anonymously"}
              </Button>
            </div>
          </div>

          {/* Admin badge */}
          {isAdmin && (
            <div className="flex items-center gap-2 mb-4 p-3 rounded-xl bg-primary/5 border border-primary/20">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-xs font-display text-primary tracking-wider">ADMIN MODERATION MODE</span>
              <span className="text-xs text-muted-foreground">— You can delete/pin any post or comment</span>
            </div>
          )}

          {/* Posts grid */}
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 rounded-2xl" />)}
            </div>
          ) : !posts || posts.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 premium-card-static rounded-2xl">
              <MessageSquare className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <p className="font-display text-xl text-foreground mb-2">No posts yet</p>
              <p className="text-muted-foreground mb-6">Be the first to start a conversation!</p>
              <Button onClick={() => setShowNewPost(true)} className="gradient-ember text-primary-foreground">
                <Plus className="w-4 h-4 mr-1" /> Create First Post
              </Button>
            </motion.div>
          ) : (
            <div className="space-y-3">
              {posts.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => setViewPostId(post.id)}
                  className="premium-card-static p-5 cursor-pointer hover:border-primary/30 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shrink-0">
                      {post.profiles?.avatar_url ? (
                        <img src={post.profiles.avatar_url} alt="" className="w-full h-full rounded-xl object-cover" />
                      ) : (
                        <User className="w-5 h-5 text-primary" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        {post.user_id ? (
                          <Link to={`/fan/${post.user_id}`} onClick={e => e.stopPropagation()} className="font-display text-sm text-foreground hover:text-primary transition-colors">
                            {getDisplayName(post)}
                          </Link>
                        ) : (
                          <span className="font-display text-sm text-foreground">{getDisplayName(post)}</span>
                        )}
                        {!post.user_id && <Badge className="text-[9px] bg-muted text-muted-foreground border-border">ANON</Badge>}
                        {tierBadge(post.profiles?.membership_tier || null)}
                        <span className="text-[10px] text-muted-foreground">{timeAgo(post.created_at)}</span>
                        {post.is_pinned && <Pin className="w-3 h-3 text-primary" />}
                      </div>
                      <h3 className="font-display text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">{post.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{post.content}</p>
                      {post.image_url && (
                        <img src={post.image_url} alt="" className="mt-2 rounded-lg max-h-40 object-cover w-full" />
                      )}
                      <div className="flex items-center gap-4 mt-3">
                        <Badge variant="outline" className="text-[10px] font-display">{post.category}</Badge>
                        <EmojiReactions
                          postId={post.id}
                          reactionCounts={allReactions?.[post.id] || {}}
                          userReactions={userReactionMap?.[post.id] || []}
                          compact
                        />
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MessageCircle className="w-3.5 h-3.5" />
                          {post.comments_count}
                        </span>
                      </div>
                    </div>
                    {/* Admin quick actions on list */}
                    {isAdmin && (
                      <div className="flex flex-col gap-1 shrink-0" onClick={e => e.stopPropagation()}>
                        <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => togglePin.mutate({ postId: post.id, pinned: !post.is_pinned })}>
                          {post.is_pinned ? <PinOff className="w-3.5 h-3.5 text-primary" /> : <Pin className="w-3.5 h-3.5 text-muted-foreground" />}
                        </Button>
                        <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => deletePost.mutate(post.id)}>
                          <Trash2 className="w-3.5 h-3.5 text-destructive" />
                        </Button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* New Post Dialog */}
      <Dialog open={showNewPost} onOpenChange={setShowNewPost}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              {user ? "New Post" : "Post Anonymously"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {!user && (
              <Input
                value={postForm.anon_name}
                onChange={e => setPostForm(p => ({ ...p, anon_name: e.target.value }))}
                placeholder="Your display name (min 2 chars)..."
                className="font-display"
                maxLength={30}
              />
            )}
            <Input
              value={postForm.title}
              onChange={e => setPostForm(p => ({ ...p, title: e.target.value }))}
              placeholder="Post title..."
              className="font-display"
            />
            <Select value={postForm.category} onValueChange={v => setPostForm(p => ({ ...p, category: v }))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
            <Textarea
              value={postForm.content}
              onChange={e => setPostForm(p => ({ ...p, content: e.target.value }))}
              placeholder="What's on your mind, fan?"
              rows={5}
            />
            {user && (
              <ImageUpload
                value={postForm.image_url}
                onChange={url => setPostForm(p => ({ ...p, image_url: url }))}
                folder="forum"
              />
            )}
            <Button
              onClick={() => createPost.mutate()}
              disabled={createPost.isPending || !postForm.title || !postForm.content || (!user && (!postForm.anon_name || postForm.anon_name.length < 2))}
              className="w-full gradient-ember text-primary-foreground font-display tracking-wider shadow-glow"
            >
              <Send className="w-4 h-4 mr-2" /> Publish Post
            </Button>
            {!user && (
              <p className="text-[11px] text-muted-foreground text-center">
                Posting anonymously. <Link to="/join" className="text-primary hover:underline">Sign in</Link> for full features (image uploads, profile badge, etc.)
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Post Detail Dialog */}
      <Dialog open={!!viewPostId} onOpenChange={open => !open && setViewPostId(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {viewPost && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    {viewPost.profiles?.avatar_url ? (
                      <img src={viewPost.profiles.avatar_url} alt="" className="w-full h-full rounded-lg object-cover" />
                    ) : (
                      <User className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      {viewPost.user_id ? (
                        <Link to={`/fan/${viewPost.user_id}`} className="font-display text-sm hover:text-primary transition-colors">{getDisplayName(viewPost)}</Link>
                      ) : (
                        <span className="font-display text-sm">{getDisplayName(viewPost)}</span>
                      )}
                      {!viewPost.user_id && <Badge className="text-[9px] bg-muted text-muted-foreground border-border">ANON</Badge>}
                      {tierBadge(viewPost.profiles?.membership_tier || null)}
                    </div>
                    <span className="text-[10px] text-muted-foreground">{timeAgo(viewPost.created_at)}</span>
                  </div>
                  <div className="ml-auto flex items-center gap-1">
                    {isAdmin && (
                      <Button size="icon" variant="ghost" onClick={() => togglePin.mutate({ postId: viewPost.id, pinned: !viewPost.is_pinned })}>
                        {viewPost.is_pinned ? <PinOff className="w-4 h-4 text-primary" /> : <Pin className="w-4 h-4 text-muted-foreground" />}
                      </Button>
                    )}
                    {canDeletePost(viewPost) && (
                      <Button size="icon" variant="ghost" onClick={() => deletePost.mutate(viewPost.id)}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    )}
                  </div>
                </div>
                <DialogTitle className="font-display text-2xl">{viewPost.title}</DialogTitle>
              </DialogHeader>

              <Badge variant="outline" className="w-fit font-display text-xs">{viewPost.category}</Badge>

              <div className="text-foreground whitespace-pre-wrap leading-relaxed">{viewPost.content}</div>
              {viewPost.image_url && (
                <img src={viewPost.image_url} alt="" className="rounded-xl w-full max-h-96 object-cover" />
              )}
              <div className="flex items-center gap-4 py-3 border-t border-border/50 flex-wrap">
                <EmojiReactions
                  postId={viewPost.id}
                  reactionCounts={allReactions?.[viewPost.id] || {}}
                  userReactions={userReactionMap?.[viewPost.id] || []}
                />
                <span className="text-sm text-muted-foreground">
                  <MessageCircle className="w-4 h-4 inline mr-1" />
                  {viewPost.comments_count} Comments
                </span>
              </div>

              {/* Comments */}
              <div className="space-y-3 border-t border-border/50 pt-4">
                <h4 className="font-display text-sm tracking-wider text-muted-foreground">COMMENTS</h4>
                {commentsLoading ? (
                  <Skeleton className="h-20" />
                ) : comments && comments.length > 0 ? (
                  comments.map(c => (
                    <div key={c.id} className="flex gap-3 p-3 rounded-xl bg-muted/30 group/comment">
                      <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center shrink-0">
                        <User className="w-3.5 h-3.5 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-display text-foreground">
                            {c.user_id ? c.profiles?.display_name || "Fan" : c.anon_name || "Anonymous"}
                          </span>
                          {!c.user_id && <Badge className="text-[8px] bg-muted text-muted-foreground border-border py-0">ANON</Badge>}
                          <span className="text-[10px] text-muted-foreground">{timeAgo(c.created_at)}</span>
                        </div>
                        <p className="text-sm text-foreground mt-1">{c.content}</p>
                      </div>
                      {canDeleteComment(c) && (
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-6 w-6 opacity-0 group-hover/comment:opacity-100 transition-opacity shrink-0"
                          onClick={() => deleteComment.mutate(c.id)}
                        >
                          <Trash2 className="w-3 h-3 text-destructive" />
                        </Button>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">No comments yet — be the first!</p>
                )}

                {/* Add comment — available to everyone */}
                <div className="space-y-2 mt-3">
                  {!user && (
                    <Input
                      value={anonName}
                      onChange={e => setAnonName(e.target.value)}
                      placeholder="Your name (min 2 chars)..."
                      className="text-sm"
                      maxLength={30}
                    />
                  )}
                  <div className="flex gap-2">
                    <Input
                      value={newComment}
                      onChange={e => handleCommentChange(e.target.value)}
                      placeholder="Write a comment..."
                      onKeyDown={e => {
                        if (e.key === "Enter" && newComment) {
                          setTyping(null);
                          addComment.mutate();
                        }
                      }}
                    />
                    <Button
                      onClick={() => { setTyping(null); addComment.mutate(); }}
                      disabled={!newComment || addComment.isPending || (!user && anonName.length < 2)}
                      className="gradient-ember text-primary-foreground"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                  {typingUsers.length > 0 && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground animate-pulse">
                      <div className="flex gap-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                      <span>
                        {typingUsers.length === 1
                          ? `${typingUsers[0]} is typing...`
                          : `${typingUsers.length} people are typing...`}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
};

export default Forum;
