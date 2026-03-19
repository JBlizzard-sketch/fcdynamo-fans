import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { StandingRow } from "@/hooks/use-supabase-data";

const schema = z.object({
  team: z.string().min(1, "Required"),
  position: z.coerce.number().min(1),
  played: z.coerce.number().default(0),
  won: z.coerce.number().default(0),
  drawn: z.coerce.number().default(0),
  lost: z.coerce.number().default(0),
  goals_for: z.coerce.number().default(0),
  goals_against: z.coerce.number().default(0),
  goal_difference: z.coerce.number().default(0),
  points: z.coerce.number().default(0),
  season: z.string().default("2025/26"),
});

type FormValues = z.infer<typeof schema>;

export function StandingForm({ item, onSubmit, isPending }: { item: StandingRow | null; onSubmit: (v: any) => void; isPending: boolean }) {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: item ? {
      team: item.team, position: item.position, played: item.played, won: item.won,
      drawn: item.drawn, lost: item.lost, goals_for: item.goals_for, goals_against: item.goals_against,
      goal_difference: item.goal_difference, points: item.points, season: item.season,
    } : { team: "", position: 1, played: 0, won: 0, drawn: 0, lost: 0, goals_for: 0, goals_against: 0, goal_difference: 0, points: 0, season: "2025/26" },
  });

  const handleSubmit = (v: FormValues) => onSubmit(item ? { id: item.id, ...v } : v);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <FormField control={form.control} name="team" render={({ field }) => (
            <FormItem><FormLabel>Team</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="position" render={({ field }) => (
            <FormItem><FormLabel>Position</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
        </div>
        <div className="grid grid-cols-4 gap-3">
          <FormField control={form.control} name="played" render={({ field }) => (
            <FormItem><FormLabel>P</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>
          )} />
          <FormField control={form.control} name="won" render={({ field }) => (
            <FormItem><FormLabel>W</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>
          )} />
          <FormField control={form.control} name="drawn" render={({ field }) => (
            <FormItem><FormLabel>D</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>
          )} />
          <FormField control={form.control} name="lost" render={({ field }) => (
            <FormItem><FormLabel>L</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>
          )} />
        </div>
        <div className="grid grid-cols-4 gap-3">
          <FormField control={form.control} name="goals_for" render={({ field }) => (
            <FormItem><FormLabel>GF</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>
          )} />
          <FormField control={form.control} name="goals_against" render={({ field }) => (
            <FormItem><FormLabel>GA</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>
          )} />
          <FormField control={form.control} name="goal_difference" render={({ field }) => (
            <FormItem><FormLabel>GD</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>
          )} />
          <FormField control={form.control} name="points" render={({ field }) => (
            <FormItem><FormLabel>Pts</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>
          )} />
        </div>
        <FormField control={form.control} name="season" render={({ field }) => (
          <FormItem><FormLabel>Season</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
        )} />
        <Button type="submit" disabled={isPending} className="w-full">{isPending ? "Saving..." : "Save"}</Button>
      </form>
    </Form>
  );
}
