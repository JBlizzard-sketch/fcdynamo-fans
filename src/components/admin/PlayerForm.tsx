import { useForm } from "react-hook-form";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { PlayerRow } from "@/hooks/use-supabase-data";

const schema = z.object({
  name: z.string().min(1, "Required"),
  number: z.coerce.number().min(1),
  position: z.string().min(1, "Required"),
  nationality: z.string().optional(),
  dob: z.string().optional(),
  height: z.string().optional(),
  bio: z.string().default(""),
  goals: z.coerce.number().default(0),
  assists: z.coerce.number().default(0),
  appearances: z.coerce.number().default(0),
  clean_sheets: z.coerce.number().default(0),
  is_key_player: z.boolean().default(false),
  image: z.string().optional(),
  nickname: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function PlayerForm({ item, onSubmit, isPending }: { item: PlayerRow | null; onSubmit: (v: any) => void; isPending: boolean }) {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: item ? {
      name: item.name, number: item.number, position: item.position,
      nationality: item.nationality ?? "", dob: item.dob ?? "", height: item.height ?? "",
      bio: item.bio, goals: item.goals, assists: item.assists, appearances: item.appearances,
      clean_sheets: item.clean_sheets, is_key_player: item.is_key_player, image: item.image ?? "",
      nickname: item.nickname ?? "",
    } : { name: "", number: 1, position: "", bio: "", goals: 0, assists: 0, appearances: 0, clean_sheets: 0, is_key_player: false },
  });

  const handleSubmit = (v: FormValues) => onSubmit(item ? { id: item.id, ...v } : v);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <FormField control={form.control} name="name" render={({ field }) => (
            <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="number" render={({ field }) => (
            <FormItem><FormLabel>#</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FormField control={form.control} name="position" render={({ field }) => (
            <FormItem><FormLabel>Position</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="nationality" render={({ field }) => (
            <FormItem><FormLabel>Nationality</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <FormField control={form.control} name="goals" render={({ field }) => (
            <FormItem><FormLabel>Goals</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>
          )} />
          <FormField control={form.control} name="assists" render={({ field }) => (
            <FormItem><FormLabel>Assists</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>
          )} />
          <FormField control={form.control} name="appearances" render={({ field }) => (
            <FormItem><FormLabel>Apps</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>
          )} />
        </div>
        <FormField control={form.control} name="bio" render={({ field }) => (
          <FormItem><FormLabel>Bio</FormLabel><FormControl><Textarea rows={3} {...field} /></FormControl></FormItem>
        )} />
        <FormField control={form.control} name="image" render={({ field }) => (
          <FormItem><FormLabel>Player Photo</FormLabel><FormControl><ImageUpload value={field.value} onChange={field.onChange} folder="players" /></FormControl></FormItem>
        )} />
        <FormField control={form.control} name="is_key_player" render={({ field }) => (
          <FormItem className="flex items-center gap-2">
            <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
            <FormLabel className="!mt-0">Key Player</FormLabel>
          </FormItem>
        )} />
        <Button type="submit" disabled={isPending} className="w-full">{isPending ? "Saving..." : "Save"}</Button>
      </form>
    </Form>
  );
}
