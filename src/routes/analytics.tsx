import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell";
import { PageHeader, StatCard, SectionCard } from "@/components/ui-bits";
import { Users, CalendarCheck, UserPlus, Receipt, Inbox } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/analytics")({
  component: Analytics,
  head: () => ({ meta: [{ title: "Analytics — Medilume" }] }),
});

async function fetchTotals() {
  const [patients, leads, appts, invoices] = await Promise.all([
    supabase.from("patients").select("id", { count: "exact", head: true }),
    supabase.from("leads").select("id", { count: "exact", head: true }),
    supabase.from("appointments").select("id", { count: "exact", head: true }),
    supabase.from("invoices").select("id", { count: "exact", head: true }),
  ]);
  return {
    patients: patients.count || 0,
    leads: leads.count || 0,
    appointments: appts.count || 0,
    invoices: invoices.count || 0,
  };
}

function Analytics() {
  const { data } = useQuery({ queryKey: ["analytics-totals"], queryFn: fetchTotals });
  const totals = data || { patients: 0, leads: 0, appointments: 0, invoices: 0 };
  const hasData = Object.values(totals).some((v) => v > 0);

  return (
    <AppShell>
      <PageHeader title="Analytics" subtitle="Real-time view of your network performance" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Patients" value={String(totals.patients)} icon={Users} accent="primary" />
        <StatCard label="Leads" value={String(totals.leads)} icon={UserPlus} accent="warning" />
        <StatCard label="Appointments" value={String(totals.appointments)} icon={CalendarCheck} accent="info" />
        <StatCard label="Invoices" value={String(totals.invoices)} icon={Receipt} accent="success" />
      </div>

      {!hasData && (
        <SectionCard>
          <div className="py-16 text-center">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-muted grid place-items-center text-muted-foreground mb-3">
              <Inbox className="h-6 w-6" />
            </div>
            <div className="font-medium">No data to analyze yet</div>
            <p className="text-sm text-muted-foreground mt-1 max-w-md mx-auto">
              Add patients, book appointments and issue invoices — charts and trends will appear here automatically.
            </p>
          </div>
        </SectionCard>
      )}
    </AppShell>
  );
}
