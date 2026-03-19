import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, XCircle, UserCheck, Users, Shield, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

function useSignupRequests() {
  return useQuery({
    queryKey: ["team-signup-requests"],
    queryFn: async () => {
      const { data, error } = await supabase.from("team_signup_requests").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },
  });
}

function useTeamMembers() {
  return useQuery({
    queryKey: ["team-members-admin"],
    queryFn: async () => {
      const { data, error } = await supabase.from("team_members").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },
  });
}

function usePlayerStats() {
  return useQuery({
    queryKey: ["player-stats-admin"],
    queryFn: async () => {
      const { data, error } = await supabase.from("player_stats").select("*");
      if (error) throw error;
      return data || [];
    },
  });
}

const roleBadgeColor: Record<string, string> = {
  player: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  coach: "bg-accent/20 text-accent border-accent/30",
  staff: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  admin: "bg-primary/20 text-primary border-primary/30",
};

const AdminTeamMembers = () => {
  const qc = useQueryClient();
  const { toast } = useToast();
  const { data: requests, isLoading: reqLoading } = useSignupRequests();
  const { data: members, isLoading: memLoading } = useTeamMembers();
  const { data: stats } = usePlayerStats();
  const [editingStats, setEditingStats] = useState<Record<string, any>>({});

  const approveRequest = useMutation({
    mutationFn: async ({ requestId, userId, fullName, role, position, jerseyNumber }: any) => {
      // Create team member
      const { error: memberErr } = await supabase.from("team_members").insert({
        user_id: userId,
        role: role,
        approved: true,
        display_name: fullName,
        position: position,
        jersey_number: jerseyNumber,
      } as any);
      if (memberErr) throw memberErr;

      // Create player stats entry
      const { error: statsErr } = await supabase.from("player_stats").insert({
        user_id: userId,
      } as any);
      if (statsErr && !statsErr.message.includes("duplicate")) console.warn(statsErr);

      // Update request status
      const { error: reqErr } = await supabase.from("team_signup_requests").update({ status: "approved" } as any).eq("id", requestId);
      if (reqErr) throw reqErr;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["team-signup-requests"] });
      qc.invalidateQueries({ queryKey: ["team-members-admin"] });
      qc.invalidateQueries({ queryKey: ["player-stats-admin"] });
      toast({ title: "Member approved! ✅" });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const rejectRequest = useMutation({
    mutationFn: async (requestId: string) => {
      const { error } = await supabase.from("team_signup_requests").update({ status: "rejected" } as any).eq("id", requestId);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["team-signup-requests"] });
      toast({ title: "Request rejected" });
    },
  });

  const updateRole = useMutation({
    mutationFn: async ({ memberId, role }: { memberId: string; role: string }) => {
      const { error } = await supabase.from("team_members").update({ role } as any).eq("id", memberId);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["team-members-admin"] });
      toast({ title: "Role updated" });
    },
  });

  const removeMember = useMutation({
    mutationFn: async (memberId: string) => {
      const { error } = await supabase.from("team_members").delete().eq("id", memberId);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["team-members-admin"] });
      toast({ title: "Member removed" });
    },
  });

  const updateStats = useMutation({
    mutationFn: async ({ userId, statsData }: { userId: string; statsData: any }) => {
      const { error } = await supabase.from("player_stats").update(statsData).eq("user_id", userId);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["player-stats-admin"] });
      toast({ title: "Stats updated" });
      setEditingStats({});
    },
  });

  const pendingRequests = requests?.filter(r => r.status === "pending") || [];
  const statsMap = new Map((stats || []).map(s => [s.user_id, s]));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-display text-foreground mb-1">Team Management</h1>
        <p className="text-sm text-muted-foreground">Approve sign-ups, manage roles, and edit player stats.</p>
      </div>

      {/* Pending Requests */}
      <div>
        <h2 className="font-display text-lg text-foreground mb-4 flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-primary" />
          Pending Sign-Up Requests
          {pendingRequests.length > 0 && (
            <Badge className="bg-primary/20 text-primary border-primary/30">{pendingRequests.length}</Badge>
          )}
        </h2>
        {reqLoading ? (
          <Skeleton className="h-20" />
        ) : pendingRequests.length === 0 ? (
          <p className="text-sm text-muted-foreground p-4 bg-muted/30 rounded-xl">No pending requests.</p>
        ) : (
          <div className="space-y-3">
            {pendingRequests.map(req => (
              <div key={req.id} className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border">
                <div className="flex-1">
                  <p className="font-display text-foreground">{req.full_name}</p>
                  <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                    <Badge className={roleBadgeColor[req.requested_role] || ""} variant="outline">{req.requested_role}</Badge>
                    {req.position && <span>{req.position}</span>}
                    {req.jersey_number && <span>#{req.jersey_number}</span>}
                    {req.phone && <span>{req.phone}</span>}
                  </div>
                </div>
                <Button
                  size="sm"
                  className="bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => approveRequest.mutate({
                    requestId: req.id,
                    userId: req.user_id,
                    fullName: req.full_name,
                    role: req.requested_role,
                    position: req.position,
                    jerseyNumber: req.jersey_number,
                  })}
                >
                  <CheckCircle className="w-4 h-4 mr-1" /> Approve
                </Button>
                <Button size="sm" variant="destructive" onClick={() => rejectRequest.mutate(req.id)}>
                  <XCircle className="w-4 h-4 mr-1" /> Reject
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Current Team Members */}
      <div>
        <h2 className="font-display text-lg text-foreground mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-primary" />
          Current Team Members
          {members && <Badge variant="outline">{members.length}</Badge>}
        </h2>
        {memLoading ? (
          <Skeleton className="h-40" />
        ) : !members || members.length === 0 ? (
          <p className="text-sm text-muted-foreground p-4 bg-muted/30 rounded-xl">No team members yet. Approve sign-up requests above.</p>
        ) : (
          <div className="space-y-3">
            {members.map(m => {
              const memberStats = statsMap.get(m.user_id);
              const isEditing = editingStats[m.user_id];
              return (
                <div key={m.id} className="p-4 bg-card rounded-xl border border-border space-y-3">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center font-display text-primary">
                      {m.jersey_number || "?"}
                    </div>
                    <div className="flex-1">
                      <p className="font-display text-foreground">{m.display_name}</p>
                      <p className="text-xs text-muted-foreground">{m.position || "No position"}</p>
                    </div>
                    <Select value={m.role} onValueChange={v => updateRole.mutate({ memberId: m.id, role: v })}>
                      <SelectTrigger className="w-28"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="player">Player</SelectItem>
                        <SelectItem value="coach">Coach</SelectItem>
                        <SelectItem value="staff">Staff</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button size="icon" variant="ghost" onClick={() => {
                      if (isEditing && memberStats) {
                        updateStats.mutate({ userId: m.user_id, statsData: editingStats[m.user_id] });
                      } else {
                        setEditingStats(prev => ({
                          ...prev,
                          [m.user_id]: memberStats || { matches_played: 0, goals: 0, assists: 0, yellow_cards: 0, red_cards: 0 },
                        }));
                      }
                    }}>
                      <Shield className="w-4 h-4 text-muted-foreground" />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={() => removeMember.mutate(m.id)}>
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                  {/* Inline stats editor */}
                  {isEditing && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-border/50">
                      {["matches_played", "goals", "assists", "clean_sheets", "yellow_cards", "red_cards", "minutes_played"].map(field => (
                        <div key={field}>
                          <label className="text-[10px] text-muted-foreground uppercase">{field.replace(/_/g, " ")}</label>
                          <Input
                            type="number"
                            className="h-8 text-sm"
                            value={editingStats[m.user_id]?.[field] ?? 0}
                            onChange={e => setEditingStats(prev => ({
                              ...prev,
                              [m.user_id]: { ...prev[m.user_id], [field]: parseInt(e.target.value) || 0 },
                            }))}
                          />
                        </div>
                      ))}
                      <div className="flex items-end">
                        <Button size="sm" className="w-full" onClick={() => updateStats.mutate({ userId: m.user_id, statsData: editingStats[m.user_id] })}>
                          Save Stats
                        </Button>
                      </div>
                    </div>
                  )}
                  {/* Show current stats inline */}
                  {!isEditing && memberStats && (
                    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                      <span>⚽ {memberStats.goals}G</span>
                      <span>🅰️ {memberStats.assists}A</span>
                      <span>📊 {memberStats.matches_played} Apps</span>
                      <span>⏱ {memberStats.minutes_played}min</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminTeamMembers;
