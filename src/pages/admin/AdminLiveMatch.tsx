import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useFixtures } from "@/hooks/use-supabase-data";
import { useLiveFixture, useMatchEvents, useMatchCommentary, useMatchStats, useRealtimeMatch } from "@/hooks/use-live-match";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Radio, Play, Square, Trash2, Plus, Activity, MessageSquare, BarChart3 } from "lucide-react";

const AdminLiveMatch = () => {
  const qc = useQueryClient();
  const { data: fixtures } = useFixtures();
  const { data: liveFixture } = useLiveFixture();

  // Selected fixture for control
  const [selectedFixtureId, setSelectedFixtureId] = useState<string>("");
  const activeFixtureId = liveFixture?.id || selectedFixtureId;

  const { data: events } = useMatchEvents(activeFixtureId || undefined);
  const { data: commentary } = useMatchCommentary(activeFixtureId || undefined);
  const { data: stats } = useMatchStats(activeFixtureId || undefined);
  useRealtimeMatch(activeFixtureId || undefined);

  // === Status mutations ===
  const setStatus = useMutation({
    mutationFn: async ({ id, status, score }: { id: string; status: string; score?: string }) => {
      const update: any = { status };
      if (score !== undefined) update.score = score;
      const { error } = await supabase.from("fixtures").update(update).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fixtures"] });
      qc.invalidateQueries({ queryKey: ["live_fixture"] });
      toast({ title: "Match status updated" });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  // === Event form ===
  const [eventForm, setEventForm] = useState({ minute: "", event_type: "goal", player_name: "", team: "", detail: "" });

  const addEvent = useMutation({
    mutationFn: async () => {
      if (!activeFixtureId) throw new Error("No fixture selected");
      const { error } = await supabase.from("match_events").insert({
        fixture_id: activeFixtureId,
        minute: parseInt(eventForm.minute),
        event_type: eventForm.event_type,
        player_name: eventForm.player_name,
        team: eventForm.team,
        detail: eventForm.detail || null,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["match_events", activeFixtureId] });
      setEventForm({ minute: "", event_type: "goal", player_name: "", team: "", detail: "" });
      toast({ title: "Event added" });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const deleteEvent = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("match_events").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["match_events", activeFixtureId] });
      toast({ title: "Event deleted" });
    },
  });

  // === Commentary form ===
  const [commForm, setCommForm] = useState({ minute: "", text: "", is_key_moment: false });

  const addCommentary = useMutation({
    mutationFn: async () => {
      if (!activeFixtureId) throw new Error("No fixture selected");
      const { error } = await supabase.from("match_commentary").insert({
        fixture_id: activeFixtureId,
        minute: parseInt(commForm.minute),
        text: commForm.text,
        is_key_moment: commForm.is_key_moment,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["match_commentary", activeFixtureId] });
      setCommForm({ minute: "", text: "", is_key_moment: false });
      toast({ title: "Commentary added" });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const deleteCommentary = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("match_commentary").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["match_commentary", activeFixtureId] });
      toast({ title: "Commentary deleted" });
    },
  });

  // === Stats form ===
  const [statsForm, setStatsForm] = useState({
    home_possession: 50, away_possession: 50,
    home_shots: 0, away_shots: 0,
    home_shots_on_target: 0, away_shots_on_target: 0,
    home_corners: 0, away_corners: 0,
    home_fouls: 0, away_fouls: 0,
    home_offsides: 0, away_offsides: 0,
  });

  const upsertStats = useMutation({
    mutationFn: async () => {
      if (!activeFixtureId) throw new Error("No fixture selected");
      // Try update first, then insert
      const { data: existing } = await supabase.from("match_stats").select("id").eq("fixture_id", activeFixtureId).maybeSingle();
      if (existing) {
        const { error } = await supabase.from("match_stats").update(statsForm).eq("fixture_id", activeFixtureId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("match_stats").insert({ fixture_id: activeFixtureId, ...statsForm });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["match_stats", activeFixtureId] });
      toast({ title: "Stats updated" });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  // Load stats when they change
  const loadedStats = stats;

  const activeFixture = fixtures?.find(f => f.id === activeFixtureId);
  const scheduledFixtures = fixtures?.filter(f => f.status === "scheduled" || f.status === "live") || [];

  // Score update
  const [scoreInput, setScoreInput] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Radio className="h-6 w-6 text-destructive animate-pulse" />
        <h1 className="text-2xl font-heading font-bold">Live Match Control</h1>
      </div>

      {/* Live Status Banner */}
      {liveFixture && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="py-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <Badge variant="destructive" className="animate-pulse">● LIVE</Badge>
                <span className="font-bold">{liveFixture.home_team} vs {liveFixture.away_team}</span>
                <span className="text-muted-foreground">{liveFixture.score || "0 - 0"}</span>
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="e.g. 2 - 1"
                  value={scoreInput}
                  onChange={e => setScoreInput(e.target.value)}
                  className="w-32"
                />
                <Button size="sm" onClick={() => setStatus.mutate({ id: liveFixture.id, status: "live", score: scoreInput })}>
                  Update Score
                </Button>
                <Button size="sm" variant="destructive" onClick={() => setStatus.mutate({ id: liveFixture.id, status: "completed", score: scoreInput || liveFixture.score || undefined })}>
                  <Square className="h-4 w-4 mr-1" /> End Match
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Fixture Selector */}
      {!liveFixture && (
        <Card>
          <CardHeader><CardTitle>Start a Live Match</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Select value={selectedFixtureId} onValueChange={setSelectedFixtureId}>
              <SelectTrigger><SelectValue placeholder="Select a fixture to go live..." /></SelectTrigger>
              <SelectContent>
                {scheduledFixtures.map(f => (
                  <SelectItem key={f.id} value={f.id}>
                    {f.date} — {f.home_team} vs {f.away_team}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedFixtureId && (
              <Button onClick={() => setStatus.mutate({ id: selectedFixtureId, status: "live", score: "0 - 0" })} disabled={setStatus.isPending}>
                <Play className="h-4 w-4 mr-2" /> Go Live
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Control Tabs */}
      {activeFixtureId && (
        <Tabs defaultValue="events" className="space-y-4">
          <TabsList className="grid grid-cols-3 w-full max-w-md">
            <TabsTrigger value="events" className="gap-2"><Activity className="h-4 w-4" /> Events</TabsTrigger>
            <TabsTrigger value="commentary" className="gap-2"><MessageSquare className="h-4 w-4" /> Commentary</TabsTrigger>
            <TabsTrigger value="stats" className="gap-2"><BarChart3 className="h-4 w-4" /> Stats</TabsTrigger>
          </TabsList>

          {/* === EVENTS TAB === */}
          <TabsContent value="events" className="space-y-4">
            <Card>
              <CardHeader><CardTitle>Add Match Event</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  <Input placeholder="Minute" type="number" value={eventForm.minute}
                    onChange={e => setEventForm(p => ({ ...p, minute: e.target.value }))} />
                  <Select value={eventForm.event_type} onValueChange={v => setEventForm(p => ({ ...p, event_type: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="goal">⚽ Goal</SelectItem>
                      <SelectItem value="yellow_card">🟡 Yellow Card</SelectItem>
                      <SelectItem value="red_card">🔴 Red Card</SelectItem>
                      <SelectItem value="substitution">🔄 Substitution</SelectItem>
                      <SelectItem value="penalty">🎯 Penalty</SelectItem>
                      <SelectItem value="own_goal">⚽ Own Goal</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input placeholder="Player Name" value={eventForm.player_name}
                    onChange={e => setEventForm(p => ({ ...p, player_name: e.target.value }))} />
                  <Input placeholder="Team" value={eventForm.team}
                    onChange={e => setEventForm(p => ({ ...p, team: e.target.value }))} />
                  <Input placeholder="Detail (optional)" value={eventForm.detail}
                    onChange={e => setEventForm(p => ({ ...p, detail: e.target.value }))} />
                </div>
                <Button className="mt-3" onClick={() => addEvent.mutate()} disabled={addEvent.isPending || !eventForm.minute || !eventForm.player_name}>
                  <Plus className="h-4 w-4 mr-1" /> Add Event
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Match Events ({events?.length || 0})</CardTitle></CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Min</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Player</TableHead>
                      <TableHead>Team</TableHead>
                      <TableHead>Detail</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {events?.map(ev => (
                      <TableRow key={ev.id}>
                        <TableCell className="font-mono">{ev.minute}'</TableCell>
                        <TableCell><Badge variant="outline">{ev.event_type}</Badge></TableCell>
                        <TableCell>{ev.player_name}</TableCell>
                        <TableCell>{ev.team}</TableCell>
                        <TableCell className="text-muted-foreground">{ev.detail || "—"}</TableCell>
                        <TableCell>
                          <Button size="icon" variant="ghost" onClick={() => deleteEvent.mutate(ev.id)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                    {(!events || events.length === 0) && (
                      <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-8">No events yet</TableCell></TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* === COMMENTARY TAB === */}
          <TabsContent value="commentary" className="space-y-4">
            <Card>
              <CardHeader><CardTitle>Add Commentary</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <Input placeholder="Minute" type="number" value={commForm.minute}
                    onChange={e => setCommForm(p => ({ ...p, minute: e.target.value }))} />
                  <div className="md:col-span-3">
                    <Textarea placeholder="Commentary text..." value={commForm.text}
                      onChange={e => setCommForm(p => ({ ...p, text: e.target.value }))} rows={2} />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="key_moment" checked={commForm.is_key_moment}
                    onCheckedChange={v => setCommForm(p => ({ ...p, is_key_moment: !!v }))} />
                  <Label htmlFor="key_moment">Key moment</Label>
                </div>
                <Button onClick={() => addCommentary.mutate()} disabled={addCommentary.isPending || !commForm.minute || !commForm.text}>
                  <Plus className="h-4 w-4 mr-1" /> Add Commentary
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Commentary Feed ({commentary?.length || 0})</CardTitle></CardHeader>
              <CardContent className="space-y-2 max-h-96 overflow-y-auto">
                {commentary?.map(c => (
                  <div key={c.id} className={`flex items-start gap-3 p-3 rounded-lg border ${c.is_key_moment ? "border-primary/50 bg-primary/5" : "border-border"}`}>
                    <span className="font-mono text-sm font-bold min-w-[3rem]">{c.minute}'</span>
                    <p className="flex-1 text-sm">{c.text}</p>
                    {c.is_key_moment && <Badge variant="default" className="text-xs">KEY</Badge>}
                    <Button size="icon" variant="ghost" onClick={() => deleteCommentary.mutate(c.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                ))}
                {(!commentary || commentary.length === 0) && (
                  <p className="text-center text-muted-foreground py-8">No commentary yet</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* === STATS TAB === */}
          <TabsContent value="stats">
            <Card>
              <CardHeader>
                <CardTitle>Match Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {activeFixture ? `${activeFixture.home_team} (Home) vs ${activeFixture.away_team} (Away)` : "Select a fixture"}
                </p>
                {[
                  { label: "Possession %", home: "home_possession", away: "away_possession" },
                  { label: "Shots", home: "home_shots", away: "away_shots" },
                  { label: "Shots on Target", home: "home_shots_on_target", away: "away_shots_on_target" },
                  { label: "Corners", home: "home_corners", away: "away_corners" },
                  { label: "Fouls", home: "home_fouls", away: "away_fouls" },
                  { label: "Offsides", home: "home_offsides", away: "away_offsides" },
                ].map(stat => (
                  <div key={stat.label} className="grid grid-cols-3 gap-3 items-center">
                    <Input type="number" value={(statsForm as any)[stat.home]}
                      onChange={e => setStatsForm(p => ({ ...p, [stat.home]: parseInt(e.target.value) || 0 }))} />
                    <p className="text-center text-sm font-medium">{stat.label}</p>
                    <Input type="number" value={(statsForm as any)[stat.away]}
                      onChange={e => setStatsForm(p => ({ ...p, [stat.away]: parseInt(e.target.value) || 0 }))} />
                  </div>
                ))}
                <Button className="w-full" onClick={() => upsertStats.mutate()} disabled={upsertStats.isPending}>
                  Save Stats
                </Button>
                {loadedStats && (
                  <Button variant="outline" className="w-full" onClick={() => setStatsForm({
                    home_possession: loadedStats.home_possession ?? 50,
                    away_possession: loadedStats.away_possession ?? 50,
                    home_shots: loadedStats.home_shots ?? 0,
                    away_shots: loadedStats.away_shots ?? 0,
                    home_shots_on_target: loadedStats.home_shots_on_target ?? 0,
                    away_shots_on_target: loadedStats.away_shots_on_target ?? 0,
                    home_corners: loadedStats.home_corners ?? 0,
                    away_corners: loadedStats.away_corners ?? 0,
                    home_fouls: loadedStats.home_fouls ?? 0,
                    away_fouls: loadedStats.away_fouls ?? 0,
                    home_offsides: loadedStats.home_offsides ?? 0,
                    away_offsides: loadedStats.away_offsides ?? 0,
                  })}>
                    Load Current Stats
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
};

export default AdminLiveMatch;
