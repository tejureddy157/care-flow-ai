import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell";
import { PageHeader, StatCard, SectionCard } from "@/components/ui-bits";
import {
  Users, CalendarCheck, IndianRupee, UserPlus, Plus, ArrowUpRight, Inbox,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/")({
  component: Dashboard,
  head: () => ({ meta: [{ title: "Dashboard — Medilume Healthcare CRM" }] }),
});

const fmtINR = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

async function fetchCounts() {
  const [patients, leads, apptToday, revenueRows] = await Promise.all([
    supabase.from("patients").select("id", { count: "exact", head: true }),
    supabase.from("leads").select("id", { count: "exact", head: true }),
    (async () => {
      const start = new Date(); start.setHours(0, 0, 0, 0);
      const end = new Date(); end.setHours(23, 59, 59, 999);
      return supabase.from("appointments")
        .select("id", { count: "exact", head: true })
        .gte("scheduled_at", start.toISOString())
        .lte("scheduled_at", end.toISOString());
    })(),
    supabase.from("invoices").select("amount,status").eq("status", "paid"),
  ]);
  const revenue = (revenueRows.data || []).reduce((s, r: any) => s + Number(r.amount || 0), 0);
  return {
    patients: patients.count || 0,
    leads: leads.count || 0,
    appointmentsToday: apptToday.count || 0,
    revenue,
  };
}

async function fetchUpcoming() {
  const { data } = await supabase
    .from("appointments")
    .select("id,patient_name,doctor_name,department,scheduled_at,status")
    .gte("scheduled_at", new Date().toISOString())
    .order("scheduled_at", { ascending: true })
    .limit(5);
  return data || [];
}

function Dashboard() {
  const { data: counts } = useQuery({ queryKey: ["dashboard-counts"], queryFn: fetchCounts });
  const { data: upcoming = [] } = useQuery({ queryKey: ["dashboard-upcoming"], queryFn: fetchUpcoming });

  return (
    <AppShell>
      <PageHeader
        title="Welcome back 👋"
        subtitle="Here's a snapshot of your network today."
        actions={
          <Link
            to="/appointments"
            className="h-10 px-4 rounded-lg bg-gradient-brand text-white text-sm font-medium inline-flex items-center gap-2 shadow-glow hover:opacity-95"
          >
            <Plus className="h-4 w-4" /> New Appointment
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Patients" value={String(counts?.patients ?? 0)} icon={Users} accent="primary" />
        <StatCard label="Appointments Today" value={String(counts?.appointmentsToday ?? 0)} icon={CalendarCheck} accent="info" />
        <StatCard label="Revenue (paid)" value={fmtINR.format(counts?.revenue ?? 0)} icon={IndianRupee} accent="success" />
        <StatCard label="Open Leads" value={String(counts?.leads ?? 0)} icon={UserPlus} accent="warning" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <SectionCard
          className="xl:col-span-2"
          title="Upcoming Appointments"
          subtitle="Next 5 scheduled visits"
          actions={
            <Link to="/appointments" className="text-sm text-primary font-medium inline-flex items-center gap-1 hover:underline">
              View all <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          {upcoming.length === 0 ? (
            <div className="py-10 text-center">
              <div className="mx-auto h-12 w-12 rounded-xl bg-muted grid place-items-center text-muted-foreground mb-3">
                <Inbox className="h-5 w-5" />
              </div>
              <div className="text-sm font-medium">No upcoming appointments</div>
              <Link to="/appointments" className="mt-3 inline-flex h-9 px-3 rounded-lg bg-primary/10 text-primary text-sm font-medium items-center gap-1.5">
                <Plus className="h-3.5 w-3.5" /> Book one
              </Link>
            </div>
          ) : (
            <ul className="divide-y -mx-5">
              {upcoming.map((u: any) => {
                const d = new Date(u.scheduled_at);
                return (
                  <li key={u.id} className="flex items-center gap-4 px-5 py-3 hover:bg-muted/40">
                    <div className="w-16 text-sm font-semibold text-primary">
                      {d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </div>
                    <div className="h-9 w-9 rounded-full bg-primary-soft grid place-items-center text-xs font-semibold text-primary">
                      {u.patient_name.split(" ").map((n: string) => n[0]).join("").slice(0,2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{u.patient_name}</div>
                      <div className="text-xs text-muted-foreground truncate">
                        {[u.doctor_name, u.department].filter(Boolean).join(" • ") || "—"}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </SectionCard>

        <SectionCard title="Quick Actions">
          <div className="grid grid-cols-2 gap-2">
            <QuickLink to="/patients" label="Add Patient" />
            <QuickLink to="/leads" label="Add Lead" />
            <QuickLink to="/appointments" label="Book Appt." />
            <QuickLink to="/billing" label="New Invoice" />
            <QuickLink to="/consultations" label="Consult." />
            <QuickLink to="/automation" label="Automation" />
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}

function QuickLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className="h-16 rounded-xl border bg-card hover:bg-muted/40 hover:border-primary/40 transition-colors grid place-items-center text-sm font-medium">
      {label}
    </Link>
  );
}
