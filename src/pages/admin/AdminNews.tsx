import { useNews, type NewsRow } from "@/hooks/use-supabase-data";
import { useNewsCrud } from "@/hooks/use-admin-mutations";
import { CrudTable, type Column } from "@/components/admin/CrudTable";
import { NewsForm } from "@/components/admin/NewsForm";
import { Badge } from "@/components/ui/badge";

const columns: Column<NewsRow>[] = [
  { key: "date", label: "Date" },
  { key: "title", label: "Title", render: (n) => <span className="font-medium line-clamp-1 max-w-[200px]">{n.title}</span> },
  { key: "category", label: "Category", render: (n) => <Badge variant="secondary">{n.category}</Badge> },
  { key: "is_hot", label: "Hot", render: (n) => n.is_hot ? "🔥" : "—" },
];

const AdminNews = () => {
  const { data, isLoading } = useNews();
  const { upsert, remove } = useNewsCrud();

  return (
    <CrudTable<NewsRow>
      title="News"
      data={data}
      isLoading={isLoading}
      columns={columns}
      searchKey="title"
      onDelete={(id) => remove.mutate(id)}
      renderForm={(item, onClose) => (
        <NewsForm item={item} onSubmit={(v) => { upsert.mutate(v as any, { onSuccess: onClose }); }} isPending={upsert.isPending} />
      )}
    />
  );
};

export default AdminNews;
