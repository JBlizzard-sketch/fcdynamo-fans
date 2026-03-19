import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import type { FixtureRow } from "@/hooks/use-supabase-data";

const schema = z.object({
  date: z.string().min(1, "Required"),
  time: z.string().default("3:00 PM"),
  home_team: z.string().min(1, "Required"),
  away_team: z.string().min(1, "Required"),
  competition: z.string().default("FKF Div One Zone B"),
  venue: z.string().min(1, "Required"),
  score: z.string().optional().nullable(),
  pen_score: z.string().optional().nullable(),
  status: z.string().default("scheduled"),
  note: z.string().optional().nullable(),
  is_featured: z.boolean().default(false),
});

type FormValues = z.infer<typeof schema>;

export function FixtureForm({ item, onSubmit, isPending }: { item: FixtureRow | null; onSubmit: (v: any) => void; isPending: boolean }) {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: item ? {
      date: item.date, time: item.time, home_team: item.home_team, away_team: item.away_team,
      competition: item.competition, venue: item.venue, score: item.score ?? "", pen_score: item.pen_score ?? "",
      status: item.status, note: item.note ?? "", is_featured: (item as any).is_featured ?? false,
    } : { date: "", time: "3:00 PM", home_team: "FC Dynamo", away_team: "", competition: "FKF Div One Zone B", venue: "Mpaka Stadium, Kitui", status: "scheduled", is_featured: false },
  });

  const handleSubmit = (v: FormValues) => {
    const cleaned = { ...v, score: v.score || null, pen_score: v.pen_score || null, note: v.note || null };
    onSubmit(item ? { id: item.id, ...cleaned } : cleaned);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <FormField control={form.control} name="date" render={({ field }) => (
            <FormItem><FormLabel>Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="time" render={({ field }) => (
            <FormItem><FormLabel>Time</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
          )} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FormField control={form.control} name="home_team" render={({ field }) => (
            <FormItem><FormLabel>Home Team</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="away_team" render={({ field }) => (
            <FormItem><FormLabel>Away Team</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FormField control={form.control} name="venue" render={({ field }) => (
            <FormItem><FormLabel>Venue</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
          )} />
          <FormField control={form.control} name="competition" render={({ field }) => (
            <FormItem><FormLabel>Competition</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
          )} />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <FormField control={form.control} name="score" render={({ field }) => (
            <FormItem><FormLabel>Score</FormLabel><FormControl><Input placeholder="2-1" {...field} value={field.value ?? ""} /></FormControl></FormItem>
          )} />
          <FormField control={form.control} name="pen_score" render={({ field }) => (
            <FormItem><FormLabel>Pen Score</FormLabel><FormControl><Input placeholder="4-3" {...field} value={field.value ?? ""} /></FormControl></FormItem>
          )} />
          <FormField control={form.control} name="status" render={({ field }) => (
            <FormItem><FormLabel>Status</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                <SelectContent>
                  {["scheduled", "live", "completed", "postponed", "cancelled"].map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormItem>
          )} />
        </div>
        <FormField control={form.control} name="is_featured" render={({ field }) => (
          <FormItem className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 p-3">
            <FormControl>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            </FormControl>
            <div>
              <FormLabel className="text-sm font-display">⭐ Weekly Challenge (2× Points)</FormLabel>
              <p className="text-xs text-muted-foreground">Featured match — predictions earn double points</p>
            </div>
          </FormItem>
        )} />
        <Button type="submit" disabled={isPending} className="w-full">{isPending ? "Saving..." : "Save"}</Button>
      </form>
    </Form>
  );
}
