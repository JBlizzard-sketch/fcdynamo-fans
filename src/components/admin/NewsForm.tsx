import { useForm } from "react-hook-form";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { NewsRow } from "@/hooks/use-supabase-data";

const schema = z.object({
  title: z.string().min(1, "Required"),
  excerpt: z.string().min(1, "Required"),
  content: z.string().optional().nullable(),
  date: z.string().min(1, "Required"),
  category: z.string().default("Matches"),
  image: z.string().optional().nullable(),
  is_hot: z.boolean().default(false),
});

type FormValues = z.infer<typeof schema>;

export function NewsForm({ item, onSubmit, isPending }: { item: NewsRow | null; onSubmit: (v: any) => void; isPending: boolean }) {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: item ? {
      title: item.title, excerpt: item.excerpt, content: item.content ?? "",
      date: item.date, category: item.category, image: item.image ?? "", is_hot: item.is_hot,
    } : { title: "", excerpt: "", content: "", date: new Date().toISOString().split("T")[0], category: "Matches", is_hot: false },
  });

  const handleSubmit = (v: FormValues) => {
    const cleaned = { ...v, content: v.content || null, image: v.image || null };
    onSubmit(item ? { id: item.id, ...cleaned } : cleaned);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-3">
        <FormField control={form.control} name="title" render={({ field }) => (
          <FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="excerpt" render={({ field }) => (
          <FormItem><FormLabel>Excerpt</FormLabel><FormControl><Textarea rows={2} {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="content" render={({ field }) => (
          <FormItem><FormLabel>Content</FormLabel><FormControl><Textarea rows={6} {...field} value={field.value ?? ""} /></FormControl></FormItem>
        )} />
        <div className="grid grid-cols-2 gap-3">
          <FormField control={form.control} name="date" render={({ field }) => (
            <FormItem><FormLabel>Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl></FormItem>
          )} />
          <FormField control={form.control} name="category" render={({ field }) => (
            <FormItem><FormLabel>Category</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
          )} />
        </div>
        <FormField control={form.control} name="image" render={({ field }) => (
          <FormItem><FormLabel>Cover Image</FormLabel><FormControl><ImageUpload value={field.value} onChange={field.onChange} folder="news" /></FormControl></FormItem>
        )} />
        <FormField control={form.control} name="is_hot" render={({ field }) => (
          <FormItem className="flex items-center gap-2">
            <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
            <FormLabel className="!mt-0">Hot Story 🔥</FormLabel>
          </FormItem>
        )} />
        <Button type="submit" disabled={isPending} className="w-full">{isPending ? "Saving..." : "Save"}</Button>
      </form>
    </Form>
  );
}
