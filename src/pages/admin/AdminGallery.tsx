import { useGallery, type GalleryRow } from "@/hooks/use-supabase-data";
import { useGalleryCrud } from "@/hooks/use-admin-mutations";
import { CrudTable, type Column } from "@/components/admin/CrudTable";
import { GalleryForm } from "@/components/admin/GalleryForm";

const columns: Column<GalleryRow>[] = [
  { key: "src", label: "Preview", render: (g) => <img src={g.src} alt={g.alt} className="h-10 w-14 object-cover rounded" /> },
  { key: "alt", label: "Alt Text" },
  { key: "category", label: "Category", render: (g) => g.category ?? "General" },
  { key: "sort_order", label: "Order" },
];

const AdminGallery = () => {
  const { data, isLoading } = useGallery();
  const { upsert, remove } = useGalleryCrud();

  return (
    <CrudTable<GalleryRow>
      title="Gallery"
      data={data}
      isLoading={isLoading}
      columns={columns}
      searchKey="alt"
      onDelete={(id) => remove.mutate(id)}
      renderForm={(item, onClose) => (
        <GalleryForm item={item} onSubmit={(v) => { upsert.mutate(v as any, { onSuccess: onClose }); }} isPending={upsert.isPending} />
      )}
    />
  );
};

export default AdminGallery;
