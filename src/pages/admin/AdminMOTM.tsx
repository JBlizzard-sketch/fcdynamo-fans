import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useFixtures } from "@/hooks/use-supabase-data";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, Plus, Trophy, Star } from "lucide-react";

function usePolls() {
  return useQuery({
    queryKey: ["motm_polls"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("motm_polls")
        .select("*, fixtures(home_team, away_team, date, score)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

function useVotes(pollId: string | undefined) {
  return useQuery({
    queryKey: ["motm_votes", pollId],
    queryFn: async () => {
      if (!pollId) return [];
      const { data, error } = await supabase
        .from("motm_votes")
        .select("*, players(name, number, position)")
        .eq("poll_id", pollId);
      if (error) throw error;
      return data;
    },
    enabled: !!pollId,
  });
}

const AdminMOTM = () => {
  const qc = useQueryClient();
  const { data: fixtures } = useFixtures();
  const { data: polls, isLoading } = usePolls();
  const [selectedFixture, setSelectedFixture] = useState("");
  const [viewPollId, setViewPollId] = useState<string>();
  const { data: votes } = useVotes(viewPollId);

  const completedFixtures = fixtures?.filter(f => f.status === "completed") || [];

  const createPoll = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("motm_polls").insert({ fixture_id: selectedFixture });
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["motm_polls"] });
      setSelectedFixture("");
      toast({ title: "MOTM poll created" });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const toggleActive = useMutation({
    mutationFn: async ({ id, is_active }: { id: string; is_active: boolean }) => {
      const { error } = await supabase.from("motm_polls").update({ is_active }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["motm_polls"] });
      toast({ title: "Poll updated" });
    },
  });

  const deletePoll = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("motm_polls").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["motm_polls"] });
      toast({ title: "Poll deleted" });
    },
  });

  // Tally votes by player
  const voteTally = votes?.reduce((acc: Record<string, { name: string; number: number; count: number }>, v: any) => {
    const key = v.player_id;
    if (!acc[key]) acc[key] = { name: v.players?.name || "Unknown", number: v.players?.number || 0, count: 0 };
    acc[key].count++;
    return acc;
  }, {});

  const sortedTally = voteTally ? Object.values(voteTally).sort((a, b) => b.count - a.count) : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Trophy className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-heading font-bold">Man of the Match Polls</h1>
      </div>

      {/* Create new poll */}
      <Card>
        <CardHeader><CardTitle>Create New Poll</CardTitle></CardHeader>
        <CardContent className="flex gap-3 flex-wrap">
          <Select value={selectedFixture} onValueChange={setSelectedFixture}>
            <SelectTrigger className="w-80"><SelectValue placeholder="Select completed fixture..." /></SelectTrigger>
            <SelectContent>
              {completedFixtures.map(f => (
                <SelectItem key={f.id} value={f.id}>
                  {f.date} — {f.home_team} vs {f.away_team} ({f.score})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={() => createPoll.mutate()} disabled={!selectedFixture || createPoll.isPending}>
            <Plus className="h-4 w-4 mr-1" /> Create Poll
          </Button>
        </CardContent>
      </Card>

      {/* Polls list */}
      <Card>
        <CardHeader><CardTitle>All Polls ({polls?.length || 0})</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Match</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Active</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {polls?.map((poll: any) => (
                <TableRow key={poll.id}>
                  <TableCell className="font-medium">
                    {poll.fixtures?.home_team} vs {poll.fixtures?.away_team}
                  </TableCell>
                  <TableCell>{poll.fixtures?.date}</TableCell>
                  <TableCell>{poll.fixtures?.score || "—"}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Switch checked={poll.is_active} onCheckedChange={v => toggleActive.mutate({ id: poll.id, is_active: v })} />
                      <Badge variant={poll.is_active ? "default" : "secondary"}>{poll.is_active ? "Active" : "Closed"}</Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button size="sm" variant="outline" onClick={() => setViewPollId(viewPollId === poll.id ? undefined : poll.id)}>
                        <Star className="h-4 w-4 mr-1" /> Results
                      </Button>
                      <Button size="icon" variant="ghost" onClick={() => deletePoll.mutate(poll.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {(!polls || polls.length === 0) && (
                <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No polls yet</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Vote results */}
      {viewPollId && (
        <Card className="border-primary/30">
          <CardHeader><CardTitle>Vote Results ({votes?.length || 0} total votes)</CardTitle></CardHeader>
          <CardContent>
            {sortedTally.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">No votes yet</p>
            ) : (
              <div className="space-y-3">
                {sortedTally.map((player, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <span className="font-mono text-lg font-bold w-8 text-center">
                      {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`}
                    </span>
                    <div className="flex-1">
                      <p className="font-medium">#{player.number} {player.name}</p>
                      <div className="h-2 bg-muted rounded-full mt-1 overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${(player.count / (votes?.length || 1)) * 100}%` }}
                        />
                      </div>
                    </div>
                    <Badge variant="outline">{player.count} votes</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AdminMOTM;
