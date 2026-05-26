import { createFileRoute } from "@tanstack/react-router";
import { CrudPage, type FieldDef, type ColumnDef } from "@/components/crud-page";
import { Badge } from "@/components/ui-bits";

export const Route = createFileRoute("/automation")({
  component: Automation,
  head: () => ({ meta: [{ title: "Automations — Medilume" }] }),
});

type Workflow = { id: string; name: string; trigger: string; action: string; status: string; description: string | null };

const fields: FieldDef[] = [
  { name: "name", label: "Workflow name", type: "text", required: true, placeholder: "24-hour appointment reminder" },
  { name: "trigger", label: "Trigger", type: "select", required: true, options: [
    "Appointment scheduled","Visit completed","Patient registered","Lead created",
    "No visit in 6 months","Invoice unpaid 7d","Patient birthday","Lab report ready"
  ].map((v) => ({ value: v, label: v })) },
  { name: "action", label: "Action", type: "select", required: true, options: [
    "Send WhatsApp message","Send SMS","Send Email","Make AI voice call",
    "Create task","Notify staff","Trigger webhook"
  ].map((v) => ({ value: v, label: v })) },
  { name: "status", label: "Status", type: "select", required: true, options: [
    { value: "active", label: "Active" }, { value: "paused", label: "Paused" }, { value: "draft", label: "Draft" },
  ]},
  { name: "description", label: "Description", type: "textarea" },
];

const tone: Record<string, "success" | "warning" | "default"> = { active: "success", paused: "warning", draft: "default" };

const columns: ColumnDef<Workflow>[] = [
  { key: "name", label: "Workflow", render: (r) => (
    <div>
      <div className="font-medium">{r.name}</div>
      {r.description && <div className="text-xs text-muted-foreground line-clamp-1">{r.description}</div>}
    </div>
  )},
  { key: "trigger", label: "Trigger" },
  { key: "action", label: "Action" },
  { key: "status", label: "Status", render: (r) => <Badge tone={tone[r.status] || "default"}>{r.status}</Badge> },
];

function Automation() {
  return (
    <CrudPage<Workflow>
      table="automations"
      title="Automations"
      subtitle="No-code workflows that engage patients automatically"
      singular="Workflow"
      columns={columns}
      fields={fields}
      defaultValues={{ name: "", trigger: "", action: "", status: "active", description: "" }}
      searchKeys={["name", "trigger", "action"]}
      emptyHint="Build your first automation: pick a trigger, choose an action, and let it run 24/7."
    />
  );
}
