import { usePlayers, type PlayerRow } from "@/hooks/use-supabase-data";
import { usePlayersCrud } from "@/hooks/use-admin-mutations";
import { CrudTable, type Column } from "@/components/admin/CrudTable";
import { PlayerForm } from "@/components/admin/PlayerForm";

const columns: Column<PlayerRow>[] = [
  { key: "number", label: "#" },
  { key: "name", label: "Name" },
  { key: "position", label: "Position" },
  { key: "appearances", label: "Apps" },
  { key: "goals", label: "Goals" },
  { key: "is_key_player", label: "Key", render: (p) => p.is_key_player ? "⭐" : "—" },
];

const AdminPlayers = () => {
  const { data, isLoading } = usePlayers();
  const { upsert, remove } = usePlayersCrud();

  return (
    <CrudTable<PlayerRow>
      title="Players"
      data={data}
      isLoading={isLoading}
      columns={columns}
      searchKey="name"
      onDelete={(id) => remove.mutate(id)}
      renderForm={(item, onClose) => (
        <PlayerForm item={item} onSubmit={(v) => { upsert.mutate(v as any, { onSuccess: onClose }); }} isPending={upsert.isPending} />
      )}
    />
  );
};

export default AdminPlayers;
