import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ImageUpload } from "@/components/admin/ImageUpload";
import type { GalleryRow } from "@/hooks/use-supabase-data";

const schema = z.object({
  src: z.string().min(1, "Image is required"),
  alt: z.string().default(""),
  category: z.string().default("General"),
  span: z.string().optional().nullable(),
  sort_order: z.coerce.number().default(0),
});

type FormValues = z.infer<typeof schema>;

export function GalleryForm({ item, onSubmit, isPending }: { item: GalleryRow | null; onSubmit: (v: any) => void; isPending: boolean }) {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: item ? {
      src: item.src, alt: item.alt, category: item.category ?? "General",
      span: item.span ?? "", sort_order: item.sort_order,
    } : { src: "", alt: "", category: "General", sort_order: 0 },
  });

  const handleSubmit = (v: FormValues) => {
    const cleaned = { ...v, span: v.span || null };
    onSubmit(item ? { id: item.id, ...cleaned } : cleaned);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-3">
        <FormField control={form.control} name="src" render={({ field }) => (
          <FormItem><FormLabel>Image</FormLabel><FormControl><ImageUpload value={field.value} onChange={(url) => field.onChange(url ?? "")} folder="gallery" /></FormControl><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="alt" render={({ field }) => (
          <FormItem><FormLabel>Alt Text</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
        )} />
        <div className="grid grid-cols-3 gap-3">
          <FormField control={form.control} name="category" render={({ field }) => (
            <FormItem><FormLabel>Category</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
          )} />
          <FormField control={form.control} name="span" render={({ field }) => (
            <FormItem><FormLabel>Span</FormLabel><FormControl><Input placeholder="e.g. wide" {...field} value={field.value ?? ""} /></FormControl></FormItem>
          )} />
          <FormField control={form.control} name="sort_order" render={({ field }) => (
            <FormItem><FormLabel>Order</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>
          )} />
        </div>
        <Button type="submit" disabled={isPending} className="w-full">{isPending ? "Saving..." : "Save"}</Button>
      </form>
    </Form>
  );
}
