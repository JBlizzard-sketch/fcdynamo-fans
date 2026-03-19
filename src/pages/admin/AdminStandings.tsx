import { useStandings, type StandingRow } from "@/hooks/use-supabase-data";
import { useStandingsCrud } from "@/hooks/use-admin-mutations";
import { CrudTable, type Column } from "@/components/admin/CrudTable";
import { StandingForm } from "@/components/admin/StandingForm";

const columns: Column<StandingRow>[] = [
  { key: "position", label: "Pos" },
  { key: "team", label: "Team" },
  { key: "played", label: "P" },
  { key: "won", label: "W" },
  { key: "drawn", label: "D" },
  { key: "lost", label: "L" },
  { key: "goals_for", label: "GF" },
  { key: "goals_against", label: "GA" },
  { key: "goal_difference", label: "GD" },
  { key: "points", label: "Pts" },
];

const AdminStandings = () => {
  const { data, isLoading } = useStandings();
  const { upsert, remove } = useStandingsCrud();

  return (
    <CrudTable<StandingRow>
      title="Standings"
      data={data}
      isLoading={isLoading}
      columns={columns}
      searchKey="team"
      onDelete={(id) => remove.mutate(id)}
      renderForm={(item, onClose) => (
        <StandingForm item={item} onSubmit={(v) => { upsert.mutate(v as any, { onSuccess: onClose }); }} isPending={upsert.isPending} />
      )}
    />
  );
};

export default AdminStandings;
