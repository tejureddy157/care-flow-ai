import { createFileRoute } from "@tanstack/react-router";
import { CrudPage, type FieldDef, type ColumnDef } from "@/components/crud-page";

export const Route = createFileRoute("/branches")({
  component: Branches,
  head: () => ({ meta: [{ title: "Branches — Medilume" }] }),
});

type Branch = { id: string; name: string; city: string | null; address: string | null; phone: string | null };

const fields: FieldDef[] = [
  { name: "name", label: "Branch name", type: "text", required: true, placeholder: "Apollo · Bangalore HQ" },
  { name: "city", label: "City", type: "text" },
  { name: "phone", label: "Phone", type: "tel" },
  { name: "address", label: "Address", type: "textarea" },
];

const columns: ColumnDef<Branch>[] = [
  { key: "name", label: "Branch", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "city", label: "City" },
  { key: "phone", label: "Phone" },
  { key: "address", label: "Address", render: (r) => (
    <span className="text-muted-foreground line-clamp-1">{r.address || "—"}</span>
  )},
];

function Branches() {
  return (
    <CrudPage<Branch>
      table="branches"
      title="Branches"
      subtitle="Hospitals, clinics and centers across your network"
      singular="Branch"
      columns={columns}
      fields={fields}
      defaultValues={{ name: "", city: "", phone: "", address: "" }}
      searchKeys={["name", "city"]}
      emptyHint="Add your first branch to start tagging patients, appointments and leads by location."
    />
  );
}
