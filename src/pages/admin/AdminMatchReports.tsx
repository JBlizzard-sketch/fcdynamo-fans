import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useFixtures } from "@/hooks/use-supabase-data";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Trash2, Plus, Pencil, FileText } from "lucide-react";

function useReports() {
  return useQuery({
    queryKey: ["match_reports_admin"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("match_reports")
        .select("*, fixtures(home_team, away_team, date, score)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

const emptyForm = {
  fixture_id: "",
  headline: "",
  narrative: "",
  fan_reaction: "",
  image: "",
  badges: "",
};

const AdminMatchReports = () => {
  const qc = useQueryClient();
  const { data: fixtures } = useFixtures();
  const { data: reports, isLoading } = useReports();
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState(emptyForm);

  const completedFixtures = fixtures?.filter(f => f.status === "completed") || [];

  const openNew = () => {
    setForm(emptyForm);
    setEditing("new");
  };

  const openEdit = (report: any) => {
    setForm({
      fixture_id: report.fixture_id,
      headline: report.headline,
      narrative: report.narrative,
      fan_reaction: report.fan_reaction || "",
      image: report.image || "",
      badges: (report.badges || []).join(", "),
    });
    setEditing(report);
  };

  const upsert = useMutation({
    mutationFn: async () => {
      const payload = {
        fixture_id: form.fixture_id,
        headline: form.headline,
        narrative: form.narrative,
        fan_reaction: form.fan_reaction || null,
        image: form.image || null,
        badges: form.badges ? form.badges.split(",").map(b => b.trim()).filter(Boolean) : [],
      };
      if (editing && editing !== "new") {
        const { error } = await supabase.from("match_reports").update(payload).eq("id", editing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("match_reports").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["match_reports_admin"] });
      setEditing(null);
      toast({ title: "Report saved" });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("match_reports").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["match_reports_admin"] });
      toast({ title: "Report deleted" });
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FileText className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-heading font-bold">Match Reports</h1>
        </div>
        <Button onClick={openNew}><Plus className="h-4 w-4 mr-1" /> New Report</Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Match</TableHead>
                <TableHead>Headline</TableHead>
                <TableHead>Badges</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports?.map((r: any) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">
                    {r.fixtures?.home_team} vs {r.fixtures?.away_team}<br />
                    <span className="text-xs text-muted-foreground">{r.fixtures?.date} • {r.fixtures?.score}</span>
                  </TableCell>
                  <TableCell className="max-w-xs truncate">{r.headline}</TableCell>
                  <TableCell>
                    <div className="flex gap-1 flex-wrap">
                      {r.badges?.map((b: string, i: number) => <Badge key={i} variant="outline" className="text-xs">{b}</Badge>)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" onClick={() => openEdit(r)}><Pencil className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost" onClick={() => remove.mutate(r.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {(!reports || reports.length === 0) && (
                <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground py-8">No reports yet</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit/Create Dialog */}
      <Dialog open={editing !== null} onOpenChange={open => !open && setEditing(null)}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing === "new" ? "New Match Report" : "Edit Match Report"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Fixture</Label>
              <Select value={form.fixture_id} onValueChange={v => setForm(p => ({ ...p, fixture_id: v }))}>
                <SelectTrigger><SelectValue placeholder="Select fixture..." /></SelectTrigger>
                <SelectContent>
                  {completedFixtures.map(f => (
                    <SelectItem key={f.id} value={f.id}>{f.date} — {f.home_team} vs {f.away_team} ({f.score})</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Headline</Label>
              <Input value={form.headline} onChange={e => setForm(p => ({ ...p, headline: e.target.value }))} placeholder="Match headline..." />
            </div>
            <div>
              <Label>Narrative</Label>
              <Textarea value={form.narrative} onChange={e => setForm(p => ({ ...p, narrative: e.target.value }))} placeholder="Full match report..." rows={6} />
            </div>
            <div>
              <Label>Fan Reaction (optional)</Label>
              <Input value={form.fan_reaction} onChange={e => setForm(p => ({ ...p, fan_reaction: e.target.value }))} />
            </div>
            <div>
              <Label>Image URL (optional)</Label>
              <Input value={form.image} onChange={e => setForm(p => ({ ...p, image: e.target.value }))} />
            </div>
            <div>
              <Label>Badges (comma-separated)</Label>
              <Input value={form.badges} onChange={e => setForm(p => ({ ...p, badges: e.target.value }))} placeholder="e.g. Derby Win, Clean Sheet" />
            </div>
            <Button className="w-full" onClick={() => upsert.mutate()} disabled={upsert.isPending || !form.fixture_id || !form.headline || !form.narrative}>
              {editing === "new" ? "Create Report" : "Save Changes"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminMatchReports;
