import { createFileRoute } from "@tanstack/react-router";
import { CrudPage, type FieldDef, type ColumnDef } from "@/components/crud-page";
import { Badge } from "@/components/ui-bits";

export const Route = createFileRoute("/appointments")({
  component: Appointments,
  head: () => ({ meta: [{ title: "Appointments — Medilume" }] }),
});

type Appointment = {
  id: string; patient_name: string; doctor_name: string | null;
  department: string | null; scheduled_at: string; duration_min: number;
  status: string; notes: string | null;
};

const tone: Record<string, "info" | "success" | "warning" | "destructive" | "default"> = {
  scheduled: "info", "checked-in": "success", completed: "default", cancelled: "destructive", "no-show": "warning",
};

const fields: FieldDef[] = [
  { name: "patient_name", label: "Patient name", type: "text", required: true },
  { name: "doctor_name", label: "Doctor", type: "text", placeholder: "Dr. Kapoor" },
  { name: "department", label: "Department", type: "select", options: [
    "Cardiology","Dermatology","Orthopedics","Dental","IVF","Neurology","Pediatrics","General"
  ].map((v) => ({ value: v, label: v })) },
  { name: "scheduled_at", label: "Date & time", type: "datetime-local", required: true },
  { name: "duration_min", label: "Duration (minutes)", type: "number", placeholder: "30" },
  { name: "status", label: "Status", type: "select", required: true, options: [
    { value: "scheduled", label: "Scheduled" },
    { value: "checked-in", label: "Checked in" },
    { value: "completed", label: "Completed" },
    { value: "cancelled", label: "Cancelled" },
    { value: "no-show", label: "No-show" },
  ]},
  { name: "notes", label: "Notes", type: "textarea" },
];

const columns: ColumnDef<Appointment>[] = [
  { key: "scheduled_at", label: "When", render: (r) => {
    const d = new Date(r.scheduled_at);
    return (
      <div>
        <div className="font-medium">{d.toLocaleDateString(undefined, { month: "short", day: "numeric" })}</div>
        <div className="text-xs text-muted-foreground">{d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
      </div>
    );
  }},
  { key: "patient_name", label: "Patient", render: (r) => <span className="font-medium">{r.patient_name}</span> },
  { key: "doctor_name", label: "Doctor" },
  { key: "department", label: "Department" },
  { key: "duration_min", label: "Duration", render: (r) => `${r.duration_min || 30} min` },
  { key: "status", label: "Status", render: (r) => <Badge tone={tone[r.status] || "default"}>{r.status}</Badge> },
];

function Appointments() {
  return (
    <CrudPage<Appointment>
      table="appointments"
      title="Appointments"
      subtitle="Schedule, track and manage visits"
      singular="Appointment"
      columns={columns}
      fields={fields}
      defaultValues={{ patient_name: "", doctor_name: "", department: "", scheduled_at: "", duration_min: 30, status: "scheduled", notes: "" }}
      orderBy="scheduled_at"
      searchKeys={["patient_name", "doctor_name", "department"]}
      emptyHint="Book your first appointment — patients you've created will be available to schedule."
    />
  );
}
