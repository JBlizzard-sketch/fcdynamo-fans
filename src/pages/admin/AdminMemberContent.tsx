import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Trash2, Plus, Pencil, Crown } from "lucide-react";

function useMemberContent() {
  return useQuery({
    queryKey: ["member_content_admin"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("member_content")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

const emptyForm = {
  title: "",
  excerpt: "",
  content: "",
  category: "Behind the Scenes",
  required_tier: "premium",
  image: "",
  published: true,
};

const AdminMemberContent = () => {
  const qc = useQueryClient();
  const { data: content, isLoading } = useMemberContent();
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState(emptyForm);

  const openNew = () => { setForm(emptyForm); setEditing("new"); };
  const openEdit = (item: any) => {
    setForm({
      title: item.title,
      excerpt: item.excerpt,
      content: item.content,
      category: item.category || "Behind the Scenes",
      required_tier: item.required_tier || "premium",
      image: item.image || "",
      published: item.published ?? true,
    });
    setEditing(item);
  };

  const upsert = useMutation({
    mutationFn: async () => {
      const payload = {
        title: form.title,
        excerpt: form.excerpt,
        content: form.content,
        category: form.category,
        required_tier: form.required_tier,
        image: form.image || null,
        published: form.published,
      };
      if (editing && editing !== "new") {
        const { error } = await supabase.from("member_content").update(payload).eq("id", editing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("member_content").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["member_content_admin"] });
      setEditing(null);
      toast({ title: "Content saved" });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("member_content").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["member_content_admin"] });
      toast({ title: "Content deleted" });
    },
  });

  const tierColor = (tier: string) => {
    if (tier === "vip") return "destructive";
    if (tier === "premium") return "default";
    return "secondary";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Crown className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-heading font-bold">Member Content</h1>
        </div>
        <Button onClick={openNew}><Plus className="h-4 w-4 mr-1" /> New Content</Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Tier</TableHead>
                <TableHead>Published</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {content?.map((item: any) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium max-w-xs truncate">{item.title}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell><Badge variant={tierColor(item.required_tier)}>{item.required_tier}</Badge></TableCell>
                  <TableCell><Badge variant={item.published ? "default" : "outline"}>{item.published ? "Yes" : "Draft"}</Badge></TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" onClick={() => openEdit(item)}><Pencil className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost" onClick={() => remove.mutate(item.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {(!content || content.length === 0) && (
                <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No content yet</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={editing !== null} onOpenChange={open => !open && setEditing(null)}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing === "new" ? "New Member Content" : "Edit Content"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Title</Label>
              <Input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
            </div>
            <div>
              <Label>Excerpt</Label>
              <Input value={form.excerpt} onChange={e => setForm(p => ({ ...p, excerpt: e.target.value }))} placeholder="Short preview text..." />
            </div>
            <div>
              <Label>Content</Label>
              <Textarea value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))} rows={8} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Category</Label>
                <Select value={form.category} onValueChange={v => setForm(p => ({ ...p, category: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Behind the Scenes">Behind the Scenes</SelectItem>
                    <SelectItem value="Training">Training</SelectItem>
                    <SelectItem value="Interviews">Interviews</SelectItem>
                    <SelectItem value="Analysis">Analysis</SelectItem>
                    <SelectItem value="Exclusive">Exclusive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Required Tier</Label>
                <Select value={form.required_tier} onValueChange={v => setForm(p => ({ ...p, required_tier: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="free">Free</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                    <SelectItem value="vip">VIP</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Image URL (optional)</Label>
              <Input value={form.image} onChange={e => setForm(p => ({ ...p, image: e.target.value }))} />
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={form.published} onCheckedChange={v => setForm(p => ({ ...p, published: v }))} />
              <Label>Published</Label>
            </div>
            <Button className="w-full" onClick={() => upsert.mutate()} disabled={upsert.isPending || !form.title || !form.content}>
              {editing === "new" ? "Create Content" : "Save Changes"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminMemberContent;
