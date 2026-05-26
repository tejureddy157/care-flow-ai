import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader, SectionCard, Badge, StatCard } from "@/components/ui-bits";
import { Plus, ChevronLeft, ChevronRight, CalendarCheck, Clock, XCircle, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/appointments")({
  component: Appointments,
  head: () => ({ meta: [{ title: "Appointments — Medilume" }] }),
});

const hours = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];
const doctors = [
  { name: "Dr. Kapoor", dept: "Cardiology", color: "var(--chart-1)" },
  { name: "Dr. Iyer", dept: "Dermatology", color: "var(--chart-3)" },
  { name: "Dr. Rao", dept: "Orthopedics", color: "var(--chart-2)" },
  { name: "Dr. Sen", dept: "IVF", color: "var(--chart-5)" },
];

type Slot = { doctor: number; hour: number; patient: string; status: "confirmed" | "checked-in" | "waiting" };
const slots: Slot[] = [
  { doctor: 0, hour: 0, patient: "Aarav Mehta", status: "confirmed" },
  { doctor: 0, hour: 3, patient: "Rahul Verma", status: "confirmed" },
  { doctor: 0, hour: 5, patient: "M. Bansal", status: "waiting" },
  { doctor: 1, hour: 1, patient: "Sara Khan", status: "checked-in" },
  { doctor: 1, hour: 2, patient: "Anjali Rao", status: "confirmed" },
  { doctor: 1, hour: 6, patient: "Neha Joshi", status: "confirmed" },
  { doctor: 2, hour: 1, patient: "Vikram Singh", status: "waiting" },
  { doctor: 2, hour: 4, patient: "Imran Qureshi", status: "confirmed" },
  { doctor: 3, hour: 2, patient: "Priya Nair", status: "confirmed" },
  { doctor: 3, hour: 5, patient: "S. Kapoor", status: "confirmed" },
  { doctor: 3, hour: 7, patient: "R. Patel", status: "waiting" },
];

const statusTone = { confirmed: "info", "checked-in": "success", waiting: "warning" } as const;

function Appointments() {
  return (
    <AppShell>
      <PageHeader
        title="Appointment Calendar"
        subtitle="Tuesday, August 19 • 4 doctors on duty"
        actions={
          <button className="h-10 px-4 rounded-lg bg-gradient-brand text-white text-sm font-medium inline-flex items-center gap-2 shadow-glow">
            <Plus className="h-4 w-4" /> Book Appointment
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Today's Appts" value="312" delta={8.1} icon={CalendarCheck} accent="primary" />
        <StatCard label="Checked In" value="84" delta={4.2} icon={Clock} accent="success" />
        <StatCard label="No-shows" value="9" delta={-12} icon={XCircle} accent="warning" />
        <StatCard label="Urgent / ER" value="3" icon={AlertCircle} accent="info" />
      </div>

      <SectionCard
        title="Daily Schedule"
        actions={
          <div className="flex items-center gap-1">
            <button className="h-8 w-8 rounded-md hover:bg-muted grid place-items-center"><ChevronLeft className="h-4 w-4" /></button>
            <span className="text-sm font-medium px-2">Aug 19, 2025</span>
            <button className="h-8 w-8 rounded-md hover:bg-muted grid place-items-center"><ChevronRight className="h-4 w-4" /></button>
          </div>
        }
      >
        <div className="overflow-x-auto -mx-5 px-5">
          <div className="min-w-[820px]">
            <div className="grid" style={{ gridTemplateColumns: `90px repeat(${doctors.length}, 1fr)` }}>
              <div></div>
              {doctors.map((d) => (
                <div key={d.name} className="px-2 pb-3 border-b">
                  <div className="text-sm font-semibold">{d.name}</div>
                  <div className="text-xs text-muted-foreground">{d.dept}</div>
                </div>
              ))}
              {hours.map((h, hi) => (
                <>
                  <div key={`h-${hi}`} className="text-xs text-muted-foreground py-3 border-r font-medium">{h}</div>
                  {doctors.map((d, di) => {
                    const slot = slots.find((s) => s.doctor === di && s.hour === hi);
                    return (
                      <div key={`${hi}-${di}`} className="border-b border-l px-1.5 py-1.5 min-h-[64px]">
                        {slot ? (
                          <div className="rounded-lg p-2 text-xs h-full" style={{ background: `color-mix(in oklab, ${d.color} 12%, transparent)`, borderLeft: `3px solid ${d.color}` }}>
                            <div className="font-medium truncate">{slot.patient}</div>
                            <div className="mt-1"><Badge tone={statusTone[slot.status]}>{slot.status}</Badge></div>
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </>
              ))}
            </div>
          </div>
        </div>
      </SectionCard>
    </AppShell>
  );
}
