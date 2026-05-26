import { createFileRoute } from "@tanstack/react-router";
import { CrudPage, type FieldDef, type ColumnDef } from "@/components/crud-page";
import { Badge } from "@/components/ui-bits";

export const Route = createFileRoute("/billing")({
  component: Billing,
  head: () => ({ meta: [{ title: "Billing — Medilume" }] }),
});

type Invoice = {
  id: string; patient_name: string; amount: number; status: string;
  due_date: string | null; description: string | null; created_at: string;
};

const tone: Record<string, "success" | "destructive" | "warning" | "default"> = {
  paid: "success", unpaid: "destructive", partial: "warning", refunded: "default",
};

const fmt = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

const fields: FieldDef[] = [
  { name: "patient_name", label: "Patient name", type: "text", required: true },
  { name: "amount", label: "Amount (INR)", type: "number", required: true, step: "0.01", placeholder: "12400" },
  { name: "status", label: "Status", type: "select", required: true, options: [
    { value: "unpaid", label: "Unpaid" },
    { value: "paid", label: "Paid" },
    { value: "partial", label: "Partial" },
    { value: "refunded", label: "Refunded" },
  ]},
  { name: "due_date", label: "Due date", type: "date" },
  { name: "description", label: "Description", type: "textarea", placeholder: "Consultation, lab tests, procedure…" },
];

const columns: ColumnDef<Invoice>[] = [
  { key: "id", label: "Invoice #", render: (r) => (
    <span className="font-mono text-xs text-muted-foreground">{r.id.slice(0, 8).toUpperCase()}</span>
  )},
  { key: "patient_name", label: "Patient", render: (r) => <span className="font-medium">{r.patient_name}</span> },
  { key: "due_date", label: "Due", render: (r) => r.due_date ? new Date(r.due_date).toLocaleDateString() : "—" },
  { key: "status", label: "Status", render: (r) => <Badge tone={tone[r.status] || "default"}>{r.status}</Badge> },
  { key: "amount", label: "Amount", className: "text-right",
    render: (r) => <span className="font-semibold">{fmt.format(Number(r.amount))}</span> },
];

function Billing() {
  return (
    <CrudPage<Invoice>
      table="invoices"
      title="Billing & Invoices"
      subtitle="Track payments and outstanding balances"
      singular="Invoice"
      columns={columns}
      fields={fields}
      defaultValues={{ patient_name: "", amount: "", status: "unpaid", due_date: "", description: "" }}
      searchKeys={["patient_name", "description"]}
      emptyHint="Issue your first invoice once you've completed a consultation."
    />
  );
}
