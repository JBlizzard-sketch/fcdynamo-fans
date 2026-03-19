import { useState, useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User, Settings, Crown, Star, Shield, Lock,
  LogOut, Heart, Edit2, Check, X, Camera
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useProfile, useMemberContent, updateProfile, type Profile } from "@/hooks/use-membership";
import { usePlayers } from "@/hooks/use-supabase-data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const tierConfig: Record<string, { icon: typeof Shield; color: string; label: string }> = {
  free: { icon: Shield, color: "text-muted-foreground", label: "Free Member" },
  premium: { icon: Star, color: "text-primary", label: "Premium Member" },
  vip: { icon: Crown, color: "text-accent", label: "VIP Member" },
};

const Membership = () => {
  const { user, signOut } = useAuth();
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: content, isLoading: contentLoading } = useMemberContent();
  const { data: players } = usePlayers();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ display_name: "", bio: "", phone: "" });
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    if (!file.type.startsWith("image/")) {
      toast({ title: "Please upload an image file", variant: "destructive" });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast({ title: "Max 5MB allowed", variant: "destructive" });
      return;
    }
    setUploadingAvatar(true);
    const ext = file.name.split(".").pop() ?? "jpg";
    const path = `avatars/${user.id}-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("club-images").upload(path, file, { cacheControl: "3600", upsert: false });
    if (error) {
      toast({ title: "Upload failed", description: error.message, variant: "destructive" });
      setUploadingAvatar(false);
      return;
    }
    const url = `https://ybpwbqkspvndkqejcknj.supabase.co/storage/v1/object/public/club-images/${path}`;
    await updateProfile(user.id, { avatar_url: url } as any);
    queryClient.invalidateQueries({ queryKey: ["profile"] });
    toast({ title: "Avatar updated! 📸" });
    setUploadingAvatar(false);
  };

  useEffect(() => {
    if (profile) {
      setForm({
        display_name: profile.display_name || "",
        bio: profile.bio || "",
        phone: profile.phone || "",
      });
    }
  }, [profile]);

  if (!user) return <Navigate to="/join" replace />;

  const tier = tierConfig[profile?.membership_tier || "free"];
  const TierIcon = tier.icon;
  const favPlayer = players?.find(p => p.id === profile?.favorite_player_id);

  const handleSave = async () => {
    if (!user) return;
    const success = await updateProfile(user.id, form);
    if (success) {
      toast({ title: "Profile updated! ✅" });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      setEditing(false);
    } else {
      toast({ title: "Failed to update", variant: "destructive" });
    }
  };

  const handleFavoritePlayer = async (playerId: string) => {
    if (!user) return;
    await updateProfile(user.id, { favorite_player_id: playerId } as any);
    queryClient.invalidateQueries({ queryKey: ["profile"] });
    toast({ title: "Favorite player updated! ❤️" });
  };

  return (
    <main>
      <section className="page-hero">
        <div className="absolute inset-0">
          <div className="w-full h-full bg-gradient-to-br from-secondary via-secondary to-background" />
          <div className="absolute inset-0 noise-overlay opacity-30" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="red-line-wide" />
              <span className="font-accent text-primary text-sm tracking-[0.3em]">MY MEMBERSHIP</span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl text-primary-foreground text-shadow-hero leading-[0.9]">
              Welcome, <span className="text-gradient-ember">{profile?.display_name || "Fan"}</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Profile sidebar */}
            <div className="lg:col-span-1">
              {profileLoading ? (
                <Skeleton className="h-80 rounded-2xl" />
              ) : (
                <div className="premium-card-glow p-6">
                  {/* Avatar */}
                  <div className="relative w-20 h-20 mx-auto mb-4 group">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden">
                      {profile?.avatar_url ? (
                        <img src={profile.avatar_url} alt="" className="w-full h-full rounded-2xl object-cover" />
                      ) : (
                        <User className="w-10 h-10 text-primary" />
                      )}
                    </div>
                    <label className="absolute inset-0 flex items-center justify-center bg-background/60 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      {uploadingAvatar ? (
                        <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Camera className="w-5 h-5 text-primary" />
                      )}
                      <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" disabled={uploadingAvatar} />
                    </label>
                  </div>

                  {/* Tier badge */}
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <TierIcon className={`w-4 h-4 ${tier.color}`} />
                    <span className={`font-display text-sm ${tier.color}`}>{tier.label}</span>
                  </div>

                  {/* Profile info */}
                  {editing ? (
                    <div className="space-y-3">
                      <Input value={form.display_name} onChange={e => setForm({ ...form, display_name: e.target.value })} placeholder="Display name" />
                      <Input value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} placeholder="Bio" />
                      <Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Phone" />
                      <div className="flex gap-2">
                        <Button onClick={handleSave} size="sm" className="flex-1 gradient-ember text-primary-foreground">
                          <Check className="w-4 h-4 mr-1" /> Save
                        </Button>
                        <Button onClick={() => setEditing(false)} size="sm" variant="outline" className="flex-1">
                          <X className="w-4 h-4 mr-1" /> Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center space-y-2">
                      <p className="font-display text-xl text-foreground">{profile?.display_name}</p>
                      {profile?.bio && <p className="text-sm text-muted-foreground">{profile.bio}</p>}
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                      <Button onClick={() => setEditing(true)} size="sm" variant="outline" className="mt-3">
                        <Edit2 className="w-3 h-3 mr-1" /> Edit Profile
                      </Button>
                    </div>
                  )}

                  {/* Favorite player */}
                  {favPlayer && (
                    <div className="mt-6 pt-4 border-t border-border/50">
                      <p className="text-xs text-muted-foreground font-display tracking-wider mb-2 text-center">FAVORITE PLAYER</p>
                      <div className="flex items-center gap-3 justify-center">
                        <Heart className="w-4 h-4 text-primary" />
                        <span className="font-display text-sm text-foreground">{favPlayer.name} #{favPlayer.number}</span>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 pt-4 border-t border-border/50">
                    <button
                      onClick={signOut}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive transition-colors mx-auto"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                </div>
              )}

              {/* Pick favorite player */}
              {players && (
                <div className="premium-card-static p-5 mt-6">
                  <p className="font-display text-sm text-foreground mb-3">Pick Your Favorite</p>
                  <div className="grid grid-cols-4 gap-2 max-h-48 overflow-y-auto">
                    {players.map(p => (
                      <button
                        key={p.id}
                        onClick={() => handleFavoritePlayer(p.id)}
                        className={`text-center p-2 rounded-lg transition-all text-[10px] font-display ${
                          p.id === profile?.favorite_player_id
                            ? "bg-primary/20 text-primary border border-primary/30"
                            : "bg-muted/50 text-muted-foreground hover:bg-muted"
                        }`}
                      >
                        #{p.number}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Member content */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Crown className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display text-2xl text-foreground">Exclusive Content</h3>
              </div>

              {contentLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map(i => <Skeleton key={i} className="h-40 rounded-xl" />)}
                </div>
              ) : !content || content.length === 0 ? (
                <div className="text-center py-16 premium-card-static">
                  <Lock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="font-display text-lg text-foreground mb-2">Exclusive content coming soon</p>
                  <p className="text-sm text-muted-foreground">Behind-the-scenes, interviews, and more — stay tuned!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {content.map((item, i) => {
                    const userTier = profile?.membership_tier || "free";
                    const tierOrder = ["free", "premium", "vip"];
                    const canAccess = tierOrder.indexOf(userTier) >= tierOrder.indexOf(item.required_tier);

                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={`premium-card-static p-5 ${!canAccess ? "opacity-60" : ""}`}
                      >
                        <div className="flex items-start gap-4">
                          {item.image && (
                            <img src={item.image} alt={item.title} className="w-24 h-24 rounded-xl object-cover shrink-0" />
                          )}
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-[9px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-display tracking-wider">
                                {item.category}
                              </span>
                              {item.required_tier !== "free" && (
                                <span className={`text-[9px] px-2 py-0.5 rounded-full font-display tracking-wider ${
                                  item.required_tier === "vip" ? "bg-accent/10 text-accent" : "bg-primary/10 text-primary"
                                }`}>
                                  {item.required_tier.toUpperCase()}
                                </span>
                              )}
                            </div>
                            <h4 className="font-display text-lg text-foreground mb-1">{item.title}</h4>
                            <p className="text-sm text-muted-foreground line-clamp-2">{canAccess ? item.excerpt : "Upgrade your membership to access this content"}</p>
                            {!canAccess && (
                              <div className="flex items-center gap-1 mt-2 text-xs text-primary">
                                <Lock className="w-3 h-3" /> Requires {item.required_tier} membership
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Membership;
