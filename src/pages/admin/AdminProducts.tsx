import { useProducts, type ProductRow } from "@/hooks/use-supabase-data";
import { useProductsCrud } from "@/hooks/use-admin-mutations";
import { CrudTable, type Column } from "@/components/admin/CrudTable";
import { ProductForm } from "@/components/admin/ProductForm";

const columns: Column<ProductRow>[] = [
  { key: "name", label: "Name" },
  { key: "price", label: "Price", render: (p) => `KES ${p.price.toLocaleString()}` },
  { key: "category", label: "Category" },
  { key: "in_stock", label: "Stock", render: (p) => p.in_stock ? "✅" : "❌" },
  { key: "badge", label: "Badge", render: (p) => p.badge ?? "—" },
];

const AdminProducts = () => {
  const { data, isLoading } = useProducts();
  const { upsert, remove } = useProductsCrud();

  return (
    <CrudTable<ProductRow>
      title="Products"
      data={data}
      isLoading={isLoading}
      columns={columns}
      searchKey="name"
      onDelete={(id) => remove.mutate(id)}
      renderForm={(item, onClose) => (
        <ProductForm item={item} onSubmit={(v) => { upsert.mutate(v as any, { onSuccess: onClose }); }} isPending={upsert.isPending} />
      )}
    />
  );
};

export default AdminProducts;
