import { createFileRoute } from "@tanstack/react-router";
import { CrudPage, type FieldDef, type ColumnDef } from "@/components/crud-page";
import { Badge } from "@/components/ui-bits";

export const Route = createFileRoute("/leads")({
  component: Leads,
  head: () => ({ meta: [{ title: "Leads — Medilume" }] }),
});

type Lead = {
  id: string; name: string; phone: string | null; email: string | null;
  source: string | null; department: string | null; score: string; status: string;
  notes: string | null; assigned_to: string | null;
};

const scoreTone: Record<string, "destructive" | "warning" | "info"> = {
  Hot: "destructive", Warm: "warning", Cold: "info",
};
const statusTone: Record<string, "info" | "primary" | "warning" | "success"> = {
  new: "info", qualified: "primary", interested: "warning", scheduled: "warning", converted: "success",
};

const fields: FieldDef[] = [
  { name: "name", label: "Full name", type: "text", required: true, placeholder: "Anjali Rao" },
  { name: "phone", label: "Phone", type: "tel", placeholder: "+91 98xxx xxxxx" },
  { name: "email", label: "Email", type: "email", placeholder: "name@example.com" },
  { name: "source", label: "Source", type: "select", options: [
    "Website","WhatsApp","Google Ads","Instagram","Referral","Walk-in","Voice Bot","Chatbot","Other"
  ].map((v) => ({ value: v, label: v })) },
  { name: "department", label: "Department", type: "select", options: [
    "Cardiology","Dermatology","Orthopedics","Dental","IVF","Neurology","Pediatrics","General"
  ].map((v) => ({ value: v, label: v })) },
  { name: "score", label: "Lead score", type: "select", required: true,
    options: ["Hot","Warm","Cold"].map((v) => ({ value: v, label: v })) },
  { name: "status", label: "Status", type: "select", required: true, options: [
    { value: "new", label: "New" },
    { value: "qualified", label: "Qualified" },
    { value: "interested", label: "Interested" },
    { value: "scheduled", label: "Appointment scheduled" },
    { value: "converted", label: "Converted" },
    { value: "lost", label: "Lost" },
  ]},
  { name: "assigned_to", label: "Assigned to", type: "text", placeholder: "Coordinator name" },
  { name: "notes", label: "Notes", type: "textarea", placeholder: "Any context about this lead…" },
];

const columns: ColumnDef<Lead>[] = [
  { key: "name", label: "Lead", render: (r) => (
    <div>
      <div className="font-medium">{r.name}</div>
      <div className="text-xs text-muted-foreground">{r.phone || r.email || "—"}</div>
    </div>
  )},
  { key: "department", label: "Department" },
  { key: "source", label: "Source" },
  { key: "score", label: "Score", render: (r) => <Badge tone={scoreTone[r.score] || "info"}>{r.score}</Badge> },
  { key: "status", label: "Status", render: (r) => <Badge tone={statusTone[r.status] || "info"}>{r.status}</Badge> },
  { key: "assigned_to", label: "Assignee", render: (r) => r.assigned_to || <span className="text-muted-foreground">Unassigned</span> },
];

function Leads() {
  return (
    <CrudPage<Lead>
      table="leads"
      title="Leads"
      subtitle="AI-qualified leads across every channel"
      singular="Lead"
      columns={columns}
      fields={fields}
      defaultValues={{ name: "", phone: "", email: "", source: "", department: "", score: "Warm", status: "new", assigned_to: "", notes: "" }}
      searchKeys={["name", "phone", "email", "department"]}
      emptyHint="Add your first lead manually or wait for chatbot/voicebot to capture inbound enquiries."
    />
  );
}
