import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader, SectionCard, Badge } from "@/components/ui-bits";
import { Stethoscope, FileText, Pill, ClipboardList, Calendar } from "lucide-react";

export const Route = createFileRoute("/consultations")({
  component: Consultations,
  head: () => ({ meta: [{ title: "Consultations — Medilume" }] }),
});

const today = [
  { time: "09:30", patient: "Aarav Mehta", complaint: "Chest tightness, post-exercise", status: "in-progress" },
  { time: "10:00", patient: "Sara Khan", complaint: "Persistent acne, 6 months", status: "completed" },
  { time: "10:45", patient: "Vikram Singh", complaint: "Lower back pain, radiating", status: "queued" },
  { time: "11:15", patient: "Priya Nair", complaint: "IVF cycle review", status: "queued" },
];

const tone = { "in-progress": "warning", completed: "success", queued: "info" } as const;

function Consultations() {
  return (
    <AppShell>
      <PageHeader title="Consultations" subtitle="Clinical notes, prescriptions & treatment plans" />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-6">
        <SectionCard title="Today's Queue" subtitle="Dr. Riya Sharma">
          <ul className="-mx-5 divide-y">
            {today.map((t, i) => (
              <li key={i} className={`px-5 py-3 flex items-center gap-3 ${t.status === "in-progress" ? "bg-primary-soft/40" : ""}`}>
                <div className="w-12 text-sm font-semibold text-primary">{t.time}</div>
                <div className="h-9 w-9 rounded-full bg-primary-soft grid place-items-center text-xs font-semibold text-primary">
                  {t.patient.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium">{t.patient}</div>
                  <div className="text-xs text-muted-foreground truncate">{t.complaint}</div>
                </div>
                <Badge tone={tone[t.status as keyof typeof tone]}>{t.status}</Badge>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Active Consultation — Aarav Mehta" subtitle="42 • Male • Cardiology • P-10234">
          <div className="space-y-5 text-sm">
            <div>
              <div className="text-xs font-semibold uppercase text-muted-foreground tracking-wider mb-2 flex items-center gap-1.5"><ClipboardList className="h-3.5 w-3.5" /> SOAP Notes</div>
              <div className="rounded-xl border bg-muted/30 p-4 space-y-2">
                <p><b>S:</b> Patient reports intermittent chest tightness during exertion for past 3 weeks. No radiation.</p>
                <p><b>O:</b> BP 138/86, HR 78, SpO₂ 98%. ECG shows mild ST depression in V4-V6.</p>
                <p><b>A:</b> Stable angina, rule out CAD. Family history positive.</p>
                <p><b>P:</b> Stress test scheduled. Start aspirin 75mg + atorvastatin 10mg. Follow-up in 7 days.</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-semibold uppercase text-muted-foreground tracking-wider mb-2 flex items-center gap-1.5"><Pill className="h-3.5 w-3.5" /> Prescription</div>
                <ul className="space-y-2">
                  <li className="rounded-lg border p-2 text-sm"><b>Aspirin 75mg</b> · 1 OD × 30 days</li>
                  <li className="rounded-lg border p-2 text-sm"><b>Atorvastatin 10mg</b> · 1 HS × 30 days</li>
                </ul>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase text-muted-foreground tracking-wider mb-2 flex items-center gap-1.5"><FileText className="h-3.5 w-3.5" /> Investigations</div>
                <ul className="space-y-2">
                  <li className="rounded-lg border p-2 text-sm">Stress ECG (TMT)</li>
                  <li className="rounded-lg border p-2 text-sm">Lipid profile + HbA1c</li>
                </ul>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button className="h-10 px-4 rounded-lg bg-gradient-brand text-white text-sm font-medium inline-flex items-center gap-2 shadow-glow">
                <Stethoscope className="h-4 w-4" /> Complete Consultation
              </button>
              <button className="h-10 px-4 rounded-lg border bg-card text-sm font-medium inline-flex items-center gap-2">
                <Calendar className="h-4 w-4" /> Schedule follow-up
              </button>
            </div>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
