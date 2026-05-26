import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader, Badge, SectionCard } from "@/components/ui-bits";
import { Plus, Search, Filter, Download, FileText, Phone, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/patients")({
  component: Patients,
  head: () => ({ meta: [{ title: "Patients — Medilume" }] }),
});

const patients = [
  { id: "P-10234", name: "Aarav Mehta", age: 42, gender: "M", phone: "+91 98123 45678", dept: "Cardiology", lastVisit: "Aug 12, 2025", status: "active", insurance: "Star Health" },
  { id: "P-10235", name: "Sara Khan", age: 29, gender: "F", phone: "+91 98123 45111", dept: "Dermatology", lastVisit: "Aug 10, 2025", status: "active", insurance: "HDFC ERGO" },
  { id: "P-10236", name: "Vikram Singh", age: 56, gender: "M", phone: "+91 98123 45222", dept: "Orthopedics", lastVisit: "Jul 30, 2025", status: "follow-up", insurance: "—" },
  { id: "P-10237", name: "Priya Nair", age: 34, gender: "F", phone: "+91 98123 45333", dept: "IVF", lastVisit: "Aug 14, 2025", status: "active", insurance: "Bajaj Allianz" },
  { id: "P-10238", name: "Rahul Verma", age: 47, gender: "M", phone: "+91 98123 45444", dept: "Cardiology", lastVisit: "May 22, 2025", status: "inactive", insurance: "—" },
  { id: "P-10239", name: "Anjali Rao", age: 31, gender: "F", phone: "+91 98123 45555", dept: "Dermatology", lastVisit: "Aug 15, 2025", status: "active", insurance: "Niva Bupa" },
  { id: "P-10240", name: "Imran Qureshi", age: 38, gender: "M", phone: "+91 98123 45666", dept: "Dental", lastVisit: "Jul 18, 2025", status: "follow-up", insurance: "—" },
];

const statusTone = { active: "success", "follow-up": "warning", inactive: "default" } as const;

function Patients() {
  return (
    <AppShell>
      <PageHeader
        title="Patient Database"
        subtitle="14,829 patients across 6 branches"
        actions={
          <>
            <button className="h-10 px-4 rounded-lg border bg-card text-sm font-medium inline-flex items-center gap-2">
              <Download className="h-4 w-4" /> Export
            </button>
            <button className="h-10 px-4 rounded-lg bg-gradient-brand text-white text-sm font-medium inline-flex items-center gap-2 shadow-glow">
              <Plus className="h-4 w-4" /> New Patient
            </button>
          </>
        }
      />

      <SectionCard>
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <div className="flex-1 min-w-[240px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input placeholder="Search by name, phone, ID..." className="w-full h-10 pl-10 pr-3 rounded-lg bg-muted/60 border border-transparent focus:bg-card focus:border-border focus:outline-none text-sm" />
          </div>
          <button className="h-10 px-3 rounded-lg border bg-card text-sm inline-flex items-center gap-2"><Filter className="h-4 w-4" /> All Departments</button>
          <button className="h-10 px-3 rounded-lg border bg-card text-sm inline-flex items-center gap-2"><Filter className="h-4 w-4" /> All Branches</button>
        </div>

        <div className="overflow-x-auto -mx-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-y bg-muted/30">
                <th className="px-5 py-3 font-medium">Patient</th>
                <th className="px-3 py-3 font-medium">ID</th>
                <th className="px-3 py-3 font-medium">Department</th>
                <th className="px-3 py-3 font-medium">Last Visit</th>
                <th className="px-3 py-3 font-medium">Insurance</th>
                <th className="px-3 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {patients.map((p) => (
                <tr key={p.id} className="hover:bg-muted/30">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-primary-soft grid place-items-center text-xs font-semibold text-primary">
                        {p.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <div className="font-medium">{p.name}</div>
                        <div className="text-xs text-muted-foreground">{p.age} • {p.gender} • {p.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 font-mono text-xs text-muted-foreground">{p.id}</td>
                  <td className="px-3 py-3">{p.dept}</td>
                  <td className="px-3 py-3 text-muted-foreground">{p.lastVisit}</td>
                  <td className="px-3 py-3 text-muted-foreground">{p.insurance}</td>
                  <td className="px-3 py-3"><Badge tone={statusTone[p.status as keyof typeof statusTone]}>{p.status}</Badge></td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button className="h-8 w-8 rounded-md hover:bg-muted grid place-items-center text-muted-foreground hover:text-primary"><FileText className="h-4 w-4" /></button>
                      <button className="h-8 w-8 rounded-md hover:bg-muted grid place-items-center text-muted-foreground hover:text-primary"><Phone className="h-4 w-4" /></button>
                      <button className="h-8 w-8 rounded-md hover:bg-muted grid place-items-center text-muted-foreground hover:text-success"><MessageSquare className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </AppShell>
  );
}
