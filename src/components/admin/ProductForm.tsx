import { useForm } from "react-hook-form";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { ProductRow } from "@/hooks/use-supabase-data";

const schema = z.object({
  name: z.string().min(1, "Required"),
  price: z.coerce.number().min(0),
  description: z.string().optional().nullable(),
  image: z.string().optional().nullable(),
  badge: z.string().optional().nullable(),
  category: z.string().default("Merchandise"),
  in_stock: z.boolean().default(true),
  sort_order: z.coerce.number().default(0),
});

type FormValues = z.infer<typeof schema>;

export function ProductForm({ item, onSubmit, isPending }: { item: ProductRow | null; onSubmit: (v: any) => void; isPending: boolean }) {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: item ? {
      name: item.name, price: item.price, description: item.description ?? "",
      image: item.image ?? "", badge: item.badge ?? "", category: item.category ?? "Merchandise",
      in_stock: item.in_stock, sort_order: item.sort_order,
    } : { name: "", price: 0, category: "Merchandise", in_stock: true, sort_order: 0 },
  });

  const handleSubmit = (v: FormValues) => {
    const cleaned = { ...v, description: v.description || null, image: v.image || null, badge: v.badge || null };
    onSubmit(item ? { id: item.id, ...cleaned } : cleaned);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-3">
        <FormField control={form.control} name="name" render={({ field }) => (
          <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <div className="grid grid-cols-2 gap-3">
          <FormField control={form.control} name="price" render={({ field }) => (
            <FormItem><FormLabel>Price (KES)</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>
          )} />
          <FormField control={form.control} name="category" render={({ field }) => (
            <FormItem><FormLabel>Category</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
          )} />
        </div>
        <FormField control={form.control} name="description" render={({ field }) => (
          <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea rows={3} {...field} value={field.value ?? ""} /></FormControl></FormItem>
        )} />
        <FormField control={form.control} name="image" render={({ field }) => (
          <FormItem><FormLabel>Product Image</FormLabel><FormControl><ImageUpload value={field.value} onChange={field.onChange} folder="products" /></FormControl></FormItem>
        )} />
        <FormField control={form.control} name="badge" render={({ field }) => (
          <FormItem><FormLabel>Badge</FormLabel><FormControl><Input placeholder="e.g. New, Sale" {...field} value={field.value ?? ""} /></FormControl></FormItem>
        )} />
        <FormField control={form.control} name="in_stock" render={({ field }) => (
          <FormItem className="flex items-center gap-2">
            <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
            <FormLabel className="!mt-0">In Stock</FormLabel>
          </FormItem>
        )} />
        <Button type="submit" disabled={isPending} className="w-full">{isPending ? "Saving..." : "Save"}</Button>
      </form>
    </Form>
  );
}
