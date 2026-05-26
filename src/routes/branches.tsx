import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader, SectionCard, Badge } from "@/components/ui-bits";
import { Building2, MapPin, Users, TrendingUp, Plus } from "lucide-react";

export const Route = createFileRoute("/branches")({
  component: Branches,
  head: () => ({ meta: [{ title: "Branches — Medilume" }] }),
});

const branches = [
  { name: "Apollo · Bangalore HQ", city: "Bangalore", staff: 142, patients: 5420, revenue: "₹18.4L", growth: 12.4, status: "live" },
  { name: "Apollo · Mumbai West", city: "Mumbai", staff: 98, patients: 3120, revenue: "₹12.1L", growth: 8.6, status: "live" },
  { name: "Apollo · Delhi NCR", city: "New Delhi", staff: 87, patients: 2890, revenue: "₹10.8L", growth: 14.2, status: "live" },
  { name: "Apollo · Chennai Central", city: "Chennai", staff: 64, patients: 1840, revenue: "₹6.2L", growth: 5.1, status: "live" },
  { name: "Apollo · Hyderabad", city: "Hyderabad", staff: 52, patients: 1240, revenue: "₹4.8L", growth: 22.1, status: "live" },
  { name: "Apollo · Pune (Opening soon)", city: "Pune", staff: 8, patients: 0, revenue: "—", growth: 0, status: "setup" },
];

function Branches() {
  return (
    <AppShell>
      <PageHeader
        title="Multi-branch Management"
        subtitle="6 branches across 6 cities"
        actions={
          <button className="h-10 px-4 rounded-lg bg-gradient-brand text-white text-sm font-medium inline-flex items-center gap-2 shadow-glow">
            <Plus className="h-4 w-4" /> Add Branch
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {branches.map((b, i) => (
          <SectionCard key={i}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-gradient-brand grid place-items-center text-white shrink-0">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">{b.name}</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                    <MapPin className="h-3 w-3" /> {b.city}
                  </div>
                </div>
              </div>
              <Badge tone={b.status === "live" ? "success" : "warning"}>{b.status}</Badge>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
              <div>
                <div className="text-xs text-muted-foreground">Staff</div>
                <div className="font-semibold mt-0.5 flex items-center gap-1"><Users className="h-3.5 w-3.5 text-muted-foreground" />{b.staff}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Patients</div>
                <div className="font-semibold mt-0.5">{b.patients.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">MTD</div>
                <div className="font-semibold mt-0.5">{b.revenue}</div>
              </div>
            </div>
            {b.status === "live" && (
              <div className="mt-3 pt-3 border-t flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Growth</span>
                <span className="inline-flex items-center gap-1 font-medium text-success"><TrendingUp className="h-3 w-3" /> +{b.growth}%</span>
              </div>
            )}
          </SectionCard>
        ))}
      </div>
    </AppShell>
  );
}
