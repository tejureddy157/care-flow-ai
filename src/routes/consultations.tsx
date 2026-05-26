import { createFileRoute } from "@tanstack/react-router";
import { CrudPage, type FieldDef, type ColumnDef } from "@/components/crud-page";

export const Route = createFileRoute("/consultations")({
  component: Consultations,
  head: () => ({ meta: [{ title: "Consultations — Medilume" }] }),
});

type Consultation = {
  id: string; patient_name: string; doctor_name: string | null;
  department: string | null; diagnosis: string | null; prescription: string | null;
  notes: string | null; consulted_at: string;
};

const fields: FieldDef[] = [
  { name: "patient_name", label: "Patient name", type: "text", required: true },
  { name: "doctor_name", label: "Doctor", type: "text" },
  { name: "department", label: "Department", type: "select", options: [
    "Cardiology","Dermatology","Orthopedics","Dental","IVF","Neurology","Pediatrics","General"
  ].map((v) => ({ value: v, label: v })) },
  { name: "consulted_at", label: "Consulted on", type: "datetime-local", required: true },
  { name: "diagnosis", label: "Diagnosis", type: "textarea", placeholder: "SOAP notes / clinical findings" },
  { name: "prescription", label: "Prescription", type: "textarea", placeholder: "Rx — drug, dose, duration" },
  { name: "notes", label: "Additional notes", type: "textarea" },
];

const columns: ColumnDef<Consultation>[] = [
  { key: "consulted_at", label: "Date", render: (r) => new Date(r.consulted_at).toLocaleDateString() },
  { key: "patient_name", label: "Patient", render: (r) => <span className="font-medium">{r.patient_name}</span> },
  { key: "doctor_name", label: "Doctor" },
  { key: "department", label: "Department" },
  { key: "diagnosis", label: "Diagnosis", render: (r) => (
    <span className="text-muted-foreground line-clamp-1">{r.diagnosis || "—"}</span>
  )},
];

function Consultations() {
  return (
    <CrudPage<Consultation>
      table="consultations"
      title="Consultations"
      subtitle="Clinical notes, prescriptions & treatment records"
      singular="Consultation"
      columns={columns}
      fields={fields}
      defaultValues={{ patient_name: "", doctor_name: "", department: "", consulted_at: "", diagnosis: "", prescription: "", notes: "" }}
      orderBy="consulted_at"
      searchKeys={["patient_name", "doctor_name", "diagnosis"]}
      emptyHint="Record your first consultation — diagnosis, prescription and notes."
    />
  );
}
