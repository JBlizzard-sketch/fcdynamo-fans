import { useState, useEffect, useRef, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import {
  Hash, Send, Users, MessageSquare, Shield, Upload, Paperclip,
  User, Clock, Mail, ChevronLeft, Circle, BarChart3, Target, Zap
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { Link, Navigate } from "react-router-dom";

// --- Hooks ---
function useTeamMembership() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["team-membership", user?.id],
    queryFn: async () => {
      const { data } = await supabase.from("team_members").select("*").eq("user_id", user!.id).eq("approved", true).maybeSingle();
      return data;
    },
    enabled: !!user,
  });
}

function useTeamChannels() {
  return useQuery({
    queryKey: ["team-channels"],
    queryFn: async () => {
      const { data, error } = await supabase.from("team_channels").select("*").order("created_at");
      if (error) throw error;
      return data || [];
    },
  });
}

function useChannelMessages(channelId: string | null) {
  return useQuery({
    queryKey: ["team-messages", channelId],
    queryFn: async () => {
      if (!channelId) return [];
      const { data, error } = await supabase
        .from("team_messages")
        .select("*")
        .eq("channel_id", channelId)
        .order("created_at", { ascending: true })
        .limit(100);
      if (error) throw error;
      return data || [];
    },
    enabled: !!channelId,
    refetchInterval: 3000,
  });
}

function useTeamMembers() {
  return useQuery({
    queryKey: ["team-members-list"],
    queryFn: async () => {
      const { data, error } = await supabase.from("team_members").select("*").eq("approved", true).order("display_name");
      if (error) throw error;
      return data || [];
    },
  });
}

function useDMs(otherUserId: string | null) {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["team-dms", otherUserId],
    queryFn: async () => {
      if (!otherUserId || !user) return [];
      const { data, error } = await supabase
        .from("team_dms")
        .select("*")
        .or(`and(sender_id.eq.${user.id},receiver_id.eq.${otherUserId}),and(sender_id.eq.${otherUserId},receiver_id.eq.${user.id})`)
        .order("created_at", { ascending: true })
        .limit(100);
      if (error) throw error;
      return data || [];
    },
    enabled: !!otherUserId,
    refetchInterval: 3000,
  });
}

function useMyStats() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["my-player-stats", user?.id],
    queryFn: async () => {
      const { data } = await supabase.from("player_stats").select("*").eq("user_id", user!.id).maybeSingle();
      return data;
    },
    enabled: !!user,
  });
}

// --- Realtime ---
function useTeamRealtime(channelId: string | null, dmUserId: string | null) {
  const qc = useQueryClient();
  const { user } = useAuth();
  const [onlineMembers, setOnlineMembers] = useState<string[]>([]);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  useEffect(() => {
    const key = user?.id || "anon";
    const ch = supabase
      .channel("team-forum-rt", { config: { presence: { key } } })
      .on("postgres_changes", { event: "*", schema: "public", table: "team_messages" }, () => {
        if (channelId) qc.invalidateQueries({ queryKey: ["team-messages", channelId] });
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "team_dms" }, () => {
        if (dmUserId) qc.invalidateQueries({ queryKey: ["team-dms", dmUserId] });
      })
      .on("presence", { event: "sync" }, () => {
        const state = ch.presenceState();
        const keys = Object.keys(state);
        setOnlineMembers(keys);
        const typers: string[] = [];
        Object.values(state).forEach((presences: any[]) => {
          presences.forEach((p: any) => {
            if (p.typing && p.user_id !== user?.id) typers.push(p.display_name || "Someone");
          });
        });
        setTypingUsers(typers);
      })
      .subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await ch.track({ user_id: user?.id, display_name: "", typing: false, joined: Date.now() });
        }
      });

    channelRef.current = ch;
    return () => { supabase.removeChannel(ch); channelRef.current = null; };
  }, [qc, channelId, dmUserId, user]);

  const setTyping = useCallback((typing: boolean, displayName: string) => {
    channelRef.current?.track({ user_id: user?.id, display_name: displayName, typing, joined: Date.now() });
  }, [user]);

  return { onlineMembers, typingUsers, setTyping };
}

const roleBadge: Record<string, string> = {
  player: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  coach: "bg-accent/20 text-accent border-accent/30",
  staff: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  admin: "bg-primary/20 text-primary border-primary/30",
};

const channelIcon: Record<string, string> = {
  group: "💬", announcement: "📢", feedback: "💡",
};

function timeAgo(date: string) {
  const s = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (s < 60) return "now";
  if (s < 3600) return `${Math.floor(s / 60)}m`;
  if (s < 86400) return `${Math.floor(s / 3600)}h`;
  return `${Math.floor(s / 86400)}d`;
}

function isOnline(lastActive: string | null) {
  if (!lastActive) return false;
  return Date.now() - new Date(lastActive).getTime() < 5 * 60 * 1000;
}

// --- Main Component ---
const TeamForum = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const qc = useQueryClient();
  const { data: membership, isLoading: memberLoading } = useTeamMembership();
  const { data: channels } = useTeamChannels();
  const { data: members } = useTeamMembers();
  const membersMap = new Map((members || []).map(m => [m.user_id, m]));

  const [view, setView] = useState<"channels" | "dms" | "dashboard">("channels");
  const [activeChannelId, setActiveChannelId] = useState<string | null>(null);
  const [dmUserId, setDmUserId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const { data: messages, isLoading: msgsLoading } = useChannelMessages(activeChannelId);
  const { data: dms } = useDMs(dmUserId);
  const { data: myStats } = useMyStats();
  const { onlineMembers, typingUsers, setTyping } = useTeamRealtime(activeChannelId, dmUserId);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, dms]);

  // Auto-select first channel
  useEffect(() => {
    if (channels && channels.length > 0 && !activeChannelId && view === "channels") {
      setActiveChannelId(channels[0].id);
    }
  }, [channels, activeChannelId, view]);

  const handleTyping = useCallback((value: string) => {
    setMessage(value);
    if (membership) {
      setTyping(true, membership.display_name);
      if (typingTimeout.current) clearTimeout(typingTimeout.current);
      typingTimeout.current = setTimeout(() => setTyping(false, membership.display_name), 2000);
    }
  }, [membership, setTyping]);

  const sendChannelMsg = useMutation({
    mutationFn: async () => {
      if (!activeChannelId || !user) return;
      const { error } = await supabase.from("team_messages").insert({
        channel_id: activeChannelId,
        user_id: user.id,
        content: message,
      } as any);
      if (error) throw error;
    },
    onSuccess: () => {
      setMessage("");
      setTyping(false, membership?.display_name || "");
      qc.invalidateQueries({ queryKey: ["team-messages", activeChannelId] });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const sendDM = useMutation({
    mutationFn: async () => {
      if (!dmUserId || !user) return;
      const { error } = await supabase.from("team_dms").insert({
        sender_id: user.id,
        receiver_id: dmUserId,
        content: message,
      } as any);
      if (error) throw error;
    },
    onSuccess: () => {
      setMessage("");
      qc.invalidateQueries({ queryKey: ["team-dms", dmUserId] });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    const path = `${user.id}/${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from("team-files").upload(path, file);
    if (error) { toast({ title: "Upload failed", description: error.message, variant: "destructive" }); return; }
    const { data: urlData } = supabase.storage.from("team-files").getPublicUrl(path);
    // Send as message with file
    if (activeChannelId) {
      await supabase.from("team_messages").insert({
        channel_id: activeChannelId, user_id: user.id,
        content: `📎 ${file.name}`, file_url: urlData.publicUrl, file_name: file.name,
      } as any);
      qc.invalidateQueries({ queryKey: ["team-messages", activeChannelId] });
    } else if (dmUserId) {
      await supabase.from("team_dms").insert({
        sender_id: user.id, receiver_id: dmUserId,
        content: `📎 ${file.name}`, file_url: urlData.publicUrl, file_name: file.name,
      } as any);
      qc.invalidateQueries({ queryKey: ["team-dms", dmUserId] });
    }
    toast({ title: "File shared! 📎" });
  };

  // Not logged in
  if (!user) return <Navigate to="/signup-team" replace />;

  // Loading membership
  if (memberLoading) return (
    <main className="section-padding bg-background">
      <div className="container mx-auto px-4"><Skeleton className="h-96" /></div>
    </main>
  );

  // Not approved
  if (!membership) return (
    <main>
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4 text-center py-20">
          <Shield className="w-16 h-16 text-primary/30 mx-auto mb-4" />
          <h1 className="font-display text-3xl text-foreground mb-4">Team Portal — Access Required</h1>
          <p className="text-muted-foreground mb-6">You need to be an approved team member to access this area.</p>
          <Link to="/signup-team">
            <Button className="gradient-ember text-primary-foreground font-display">Apply for Team Access</Button>
          </Link>
        </div>
      </section>
    </main>
  );

  const activeChannel = channels?.find(c => c.id === activeChannelId);
  const dmPartner = dmUserId ? membersMap.get(dmUserId) : null;
  const chatMessages = view === "dms" && dmUserId ? dms : messages;

  return (
    <main className="bg-background min-h-screen">
      <div className="flex h-[calc(100vh-8rem)]">
        {/* Sidebar */}
        <aside className="w-64 bg-secondary border-r border-border flex flex-col shrink-0 hidden md:flex">
          {/* User info */}
          <div className="p-4 border-b border-border/30">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center font-display text-primary text-sm">
                {membership.jersey_number || "?"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display text-sm text-secondary-foreground truncate">{membership.display_name}</p>
                <Badge className={`${roleBadge[membership.role]} text-[9px]`}>{membership.role.toUpperCase()}</Badge>
              </div>
            </div>
            <div className="flex items-center gap-1 mt-2 text-[10px] text-muted-foreground">
              <Circle className="w-2 h-2 fill-green-500 text-green-500" />
              {onlineMembers.length} online
            </div>
          </div>

          {/* Nav tabs */}
          <div className="flex border-b border-border/30">
            {[
              { key: "channels", icon: Hash, label: "Channels" },
              { key: "dms", icon: Mail, label: "DMs" },
              { key: "dashboard", icon: BarChart3, label: "Stats" },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => { setView(tab.key as any); if (tab.key !== "dms") setDmUserId(null); if (tab.key !== "channels") setActiveChannelId(null); }}
                className={`flex-1 flex flex-col items-center gap-0.5 py-3 text-[10px] font-display transition-colors ${
                  view === tab.key ? "text-primary bg-primary/5" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Channel / DM list */}
          <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
            {view === "channels" && channels?.map(ch => (
              <button
                key={ch.id}
                onClick={() => { setActiveChannelId(ch.id); setDmUserId(null); }}
                className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-display transition-all ${
                  activeChannelId === ch.id ? "bg-primary/10 text-primary" : "text-secondary-foreground/70 hover:bg-muted/20"
                }`}
              >
                <span>{channelIcon[ch.channel_type] || "💬"}</span>
                <span className="truncate">{ch.name}</span>
              </button>
            ))}

            {view === "dms" && members?.filter(m => m.user_id !== user?.id).map(m => (
              <button
                key={m.user_id}
                onClick={() => { setDmUserId(m.user_id); setActiveChannelId(null); }}
                className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition-all ${
                  dmUserId === m.user_id ? "bg-primary/10 text-primary" : "text-secondary-foreground/70 hover:bg-muted/20"
                }`}
              >
                <div className="relative">
                  <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center text-[10px] font-display">
                    {m.jersey_number || "?"}
                  </div>
                  {isOnline(m.last_active_at) && (
                    <Circle className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 fill-green-500 text-green-500" />
                  )}
                </div>
                <div className="flex-1 text-left min-w-0">
                  <p className="text-xs font-display truncate">{m.display_name}</p>
                  <p className="text-[9px] text-muted-foreground">{m.role}</p>
                </div>
              </button>
            ))}

            {view === "dashboard" && (
              <div className="p-3 space-y-4">
                <h3 className="font-display text-xs text-muted-foreground tracking-wider">YOUR STATS</h3>
                {myStats ? (
                  <div className="space-y-2">
                    {[
                      { label: "Matches", value: myStats.matches_played, icon: "⚽" },
                      { label: "Goals", value: myStats.goals, icon: "🥅" },
                      { label: "Assists", value: myStats.assists, icon: "🅰️" },
                      { label: "Clean Sheets", value: myStats.clean_sheets, icon: "🧤" },
                      { label: "Minutes", value: myStats.minutes_played, icon: "⏱" },
                      { label: "Yellow Cards", value: myStats.yellow_cards, icon: "🟨" },
                      { label: "Red Cards", value: myStats.red_cards, icon: "🟥" },
                    ].map(s => (
                      <div key={s.label} className="flex items-center justify-between px-3 py-2 bg-muted/30 rounded-lg">
                        <span className="text-xs text-secondary-foreground/70">{s.icon} {s.label}</span>
                        <span className="font-display text-sm text-secondary-foreground">{s.value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground">No stats yet.</p>
                )}

                {/* Request to Coach */}
                {membership.role === "player" && (
                  <button
                    onClick={() => {
                      const coach = members?.find(m => m.role === "coach");
                      if (coach) { setView("dms"); setDmUserId(coach.user_id); }
                      else toast({ title: "No coach found", variant: "destructive" });
                    }}
                    className="w-full flex items-center gap-2 px-4 py-3 rounded-xl bg-primary/10 border border-primary/20 text-primary text-xs font-display tracking-wider hover:bg-primary/20 transition-colors"
                  >
                    <Target className="w-4 h-4" />
                    Request to Coach
                  </button>
                )}
              </div>
            )}
          </div>
        </aside>

        {/* Main chat area */}
        <div className="flex-1 flex flex-col">
          {/* Chat header */}
          <div className="h-14 border-b border-border flex items-center justify-between px-4 bg-card">
            <div className="flex items-center gap-3">
              {/* Mobile back */}
              <button onClick={() => { setActiveChannelId(null); setDmUserId(null); }} className="md:hidden">
                <ChevronLeft className="w-5 h-5 text-muted-foreground" />
              </button>
              {activeChannel ? (
                <>
                  <span className="text-lg">{channelIcon[activeChannel.channel_type] || "💬"}</span>
                  <div>
                    <p className="font-display text-sm text-foreground">{activeChannel.name}</p>
                    <p className="text-[10px] text-muted-foreground">{activeChannel.description}</p>
                  </div>
                </>
              ) : dmPartner ? (
                <>
                  <div className="relative">
                    <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center font-display text-xs">
                      {dmPartner.jersey_number || "?"}
                    </div>
                    {isOnline(dmPartner.last_active_at) && (
                      <Circle className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 fill-green-500 text-green-500" />
                    )}
                  </div>
                  <div>
                    <p className="font-display text-sm text-foreground">{dmPartner.display_name}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {isOnline(dmPartner.last_active_at) ? "Online" : `Last active ${timeAgo(dmPartner.last_active_at || "")}`}
                    </p>
                  </div>
                </>
              ) : view === "dashboard" ? (
                <p className="font-display text-foreground">Player Dashboard</p>
              ) : (
                <p className="font-display text-muted-foreground">Select a channel or conversation</p>
              )}
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Users className="w-3.5 h-3.5" />
              <span>{onlineMembers.length} online</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {view === "dashboard" && !activeChannelId && !dmUserId ? (
              /* Dashboard view in main area */
              <div className="max-w-2xl mx-auto space-y-6 py-8">
                <div className="text-center">
                  <h2 className="font-display text-3xl text-foreground mb-2">
                    Welcome, <span className="text-gradient-ember">{membership.display_name}</span>
                  </h2>
                  <Badge className={`${roleBadge[membership.role]} text-xs`}>{membership.role.toUpperCase()}</Badge>
                </div>
                {myStats && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label: "Apps", value: myStats.matches_played, icon: Zap },
                      { label: "Goals", value: myStats.goals, icon: Target },
                      { label: "Assists", value: myStats.assists, icon: Users },
                      { label: "Minutes", value: myStats.minutes_played, icon: Clock },
                    ].map(s => (
                      <motion.div key={s.label} whileHover={{ y: -2 }} className="premium-card p-5 text-center">
                        <s.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                        <p className="font-display text-2xl text-foreground">{s.value}</p>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{s.label}</p>
                      </motion.div>
                    ))}
                  </div>
                )}
                <div className="premium-card-static p-6 text-center">
                  <MessageSquare className="w-8 h-8 text-muted-foreground/30 mx-auto mb-3" />
                  <p className="text-muted-foreground text-sm">Select a channel or teammate to start chatting.</p>
                </div>
              </div>
            ) : (
              <>
                {(chatMessages || []).map((msg: any) => {
                  const sender = membersMap.get(msg.user_id || msg.sender_id);
                  const isMe = (msg.user_id || msg.sender_id) === user?.id;
                  return (
                    <div key={msg.id} className={`flex gap-3 ${isMe ? "flex-row-reverse" : ""}`}>
                      <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0 text-[10px] font-display text-muted-foreground">
                        {sender?.jersey_number || <User className="w-3.5 h-3.5" />}
                      </div>
                      <div className={`max-w-[70%] ${isMe ? "items-end" : ""}`}>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-[10px] font-display text-foreground">{sender?.display_name || "Unknown"}</span>
                          {sender && <Badge className={`${roleBadge[sender.role]} text-[8px] py-0`}>{sender.role}</Badge>}
                          <span className="text-[9px] text-muted-foreground">{timeAgo(msg.created_at)}</span>
                        </div>
                        <div className={`rounded-2xl px-4 py-2.5 text-sm ${
                          isMe
                            ? "bg-primary text-primary-foreground rounded-tr-sm"
                            : "bg-muted text-foreground rounded-tl-sm"
                        }`}>
                          {msg.content}
                          {msg.file_url && (
                            <a href={msg.file_url} target="_blank" rel="noopener noreferrer" className="block mt-1 text-xs underline opacity-80">
                              📎 {msg.file_name || "Download file"}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Typing indicator */}
          {typingUsers.length > 0 && (
            <div className="px-4 py-1 text-xs text-muted-foreground flex items-center gap-2">
              <div className="flex gap-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
              {typingUsers.join(", ")} {typingUsers.length === 1 ? "is" : "are"} typing...
            </div>
          )}

          {/* Input bar */}
          {(activeChannelId || dmUserId) && (
            <div className="border-t border-border p-3 bg-card">
              <div className="flex gap-2">
                <label className="cursor-pointer shrink-0">
                  <input type="file" className="hidden" onChange={handleFileUpload} />
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors">
                    <Paperclip className="w-4 h-4 text-muted-foreground" />
                  </div>
                </label>
                <Input
                  value={message}
                  onChange={e => handleTyping(e.target.value)}
                  placeholder={activeChannel ? `Message #${activeChannel.name}...` : `Message ${dmPartner?.display_name || ""}...`}
                  onKeyDown={e => {
                    if (e.key === "Enter" && message.trim()) {
                      if (activeChannelId) sendChannelMsg.mutate();
                      else if (dmUserId) sendDM.mutate();
                    }
                  }}
                  className="flex-1"
                />
                <Button
                  onClick={() => {
                    if (activeChannelId) sendChannelMsg.mutate();
                    else if (dmUserId) sendDM.mutate();
                  }}
                  disabled={!message.trim()}
                  className="gradient-ember text-primary-foreground shrink-0"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default TeamForum;
