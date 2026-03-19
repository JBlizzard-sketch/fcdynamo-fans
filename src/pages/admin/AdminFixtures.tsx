import { useFixtures, type FixtureRow } from "@/hooks/use-supabase-data";
import { useFixturesCrud } from "@/hooks/use-admin-mutations";
import { CrudTable, type Column } from "@/components/admin/CrudTable";
import { FixtureForm } from "@/components/admin/FixtureForm";
import { Badge } from "@/components/ui/badge";

const columns: Column<FixtureRow>[] = [
  { key: "date", label: "Date" },
  { key: "home_team", label: "Home" },
  { key: "away_team", label: "Away" },
  { key: "score", label: "Score", render: (f) => f.score ?? "—" },
  { key: "status", label: "Status", render: (f) => <Badge variant={f.status === "completed" ? "default" : "secondary"}>{f.status}</Badge> },
  { key: "venue", label: "Venue" },
  { key: "is_featured" as any, label: "⭐", render: (f: any) => f.is_featured ? <Badge className="bg-primary/20 text-primary">2×</Badge> : "—" },
];

const AdminFixtures = () => {
  const { data, isLoading } = useFixtures();
  const { upsert, remove } = useFixturesCrud();

  return (
    <CrudTable<FixtureRow>
      title="Fixtures"
      data={data}
      isLoading={isLoading}
      columns={columns}
      searchKey="home_team"
      onDelete={(id) => remove.mutate(id)}
      renderForm={(item, onClose) => (
        <FixtureForm item={item} onSubmit={(v) => { upsert.mutate(v as any, { onSuccess: onClose }); }} isPending={upsert.isPending} />
      )}
    />
  );
};

export default AdminFixtures;
