import { createFileRoute } from "@tanstack/react-router";
import { CrudPage, type FieldDef, type ColumnDef } from "@/components/crud-page";
import { Badge } from "@/components/ui-bits";

export const Route = createFileRoute("/patients")({
  component: Patients,
  head: () => ({ meta: [{ title: "Patients — Medilume" }] }),
});

type Patient = {
  id: string; name: string; age: number | null; gender: string | null;
  phone: string | null; email: string | null; department: string | null;
  insurance: string | null; status: string;
};

const statusTone: Record<string, "success" | "warning" | "default"> = {
  active: "success", "follow-up": "warning", inactive: "default",
};

const fields: FieldDef[] = [
  { name: "name", label: "Full name", type: "text", required: true },
  { name: "age", label: "Age", type: "number" },
  { name: "gender", label: "Gender", type: "select", options: [
    { value: "Male", label: "Male" }, { value: "Female", label: "Female" }, { value: "Other", label: "Other" }
  ]},
  { name: "phone", label: "Phone", type: "tel" },
  { name: "email", label: "Email", type: "email" },
  { name: "department", label: "Primary department", type: "select", options: [
    "Cardiology","Dermatology","Orthopedics","Dental","IVF","Neurology","Pediatrics","General"
  ].map((v) => ({ value: v, label: v })) },
  { name: "insurance", label: "Insurance", type: "text", placeholder: "Star Health, HDFC ERGO…" },
  { name: "status", label: "Status", type: "select", required: true, options: [
    { value: "active", label: "Active" },
    { value: "follow-up", label: "Follow-up" },
    { value: "inactive", label: "Inactive" },
  ]},
];

const columns: ColumnDef<Patient>[] = [
  { key: "name", label: "Patient", render: (r) => (
    <div className="flex items-center gap-3">
      <div className="h-9 w-9 rounded-full bg-primary-soft grid place-items-center text-xs font-semibold text-primary">
        {r.name.split(" ").map(n => n[0]).join("").slice(0,2)}
      </div>
      <div>
        <div className="font-medium">{r.name}</div>
        <div className="text-xs text-muted-foreground">
          {[r.age && `${r.age}y`, r.gender, r.phone].filter(Boolean).join(" • ") || "—"}
        </div>
      </div>
    </div>
  )},
  { key: "department", label: "Department" },
  { key: "insurance", label: "Insurance" },
  { key: "status", label: "Status", render: (r) => <Badge tone={statusTone[r.status] || "default"}>{r.status}</Badge> },
];

function Patients() {
  return (
    <CrudPage<Patient>
      table="patients"
      title="Patients"
      subtitle="Complete patient directory"
      singular="Patient"
      columns={columns}
      fields={fields}
      defaultValues={{ name: "", age: "", gender: "", phone: "", email: "", department: "", insurance: "", status: "active" }}
      searchKeys={["name", "phone", "email", "department"]}
      emptyHint="Register your first patient to start managing appointments, consultations and billing."
    />
  );
}
