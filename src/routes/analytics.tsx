import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader, SectionCard, StatCard, Badge } from "@/components/ui-bits";
import { Users, TrendingUp, Repeat, Star } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis } from "recharts";

export const Route = createFileRoute("/analytics")({
  component: Analytics,
  head: () => ({ meta: [{ title: "Analytics — Medilume" }] }),
});

const funnel = [
  { stage: "Leads", v: 4820, c: "var(--chart-1)" },
  { stage: "Qualified", v: 3210, c: "var(--chart-2)" },
  { stage: "Engaged", v: 2110, c: "var(--chart-3)" },
  { stage: "Booked", v: 1480, c: "var(--chart-4)" },
  { stage: "Converted", v: 1042, c: "var(--chart-5)" },
];

const months = ["Mar", "Apr", "May", "Jun", "Jul", "Aug"];
const cohort = months.map((m, i) => ({ m, newP: 220 + i * 30, returning: 140 + i * 22 }));
const perf = [
  { k: "Conversion", v: 82 }, { k: "Retention", v: 74 }, { k: "Satisfaction", v: 91 },
  { k: "Response", v: 88 }, { k: "Automation", v: 67 }, { k: "Revenue", v: 79 },
];

function Analytics() {
  return (
    <AppShell>
      <PageHeader title="Analytics" subtitle="Enterprise-grade healthcare intelligence" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="New Patients" value="1,042" delta={18.4} icon={Users} accent="primary" />
        <StatCard label="Conversion Rate" value="34.2%" delta={4.2} icon={TrendingUp} accent="success" />
        <StatCard label="Repeat Visit Rate" value="61.4%" delta={2.8} icon={Repeat} accent="info" />
        <StatCard label="Patient Satisfaction" value="4.8/5" delta={1.4} icon={Star} accent="warning" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        <SectionCard className="xl:col-span-2" title="Acquisition Funnel">
          <div className="space-y-3">
            {funnel.map((f, i) => {
              const pct = (f.v / funnel[0].v) * 100;
              return (
                <div key={f.stage}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium">{f.stage}</span>
                    <span className="text-muted-foreground">{f.v.toLocaleString()} <Badge tone="default">{pct.toFixed(0)}%</Badge></span>
                  </div>
                  <div className="h-8 rounded-lg bg-muted overflow-hidden">
                    <div className="h-full rounded-lg" style={{ width: `${pct}%`, background: f.c, opacity: 0.85 - i * 0.08 }} />
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard title="Performance Radar">
          <div className="h-64">
            <ResponsiveContainer>
              <RadarChart data={perf}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="k" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                <Radar dataKey="v" stroke="var(--chart-1)" fill="var(--chart-1)" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <SectionCard title="New vs Returning Patients">
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={cohort}>
                <XAxis dataKey="m" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
                <Bar dataKey="newP" stackId="a" fill="var(--chart-1)" radius={[0, 0, 0, 0]} />
                <Bar dataKey="returning" stackId="a" fill="var(--chart-3)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="No-show Rate Trend">
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={[8.4, 7.9, 7.1, 6.2, 5.4, 4.8, 4.1].map((v, i) => ({ m: months[i] || "Sep", v }))}>
                <XAxis dataKey="m" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
                <Line type="monotone" dataKey="v" stroke="var(--chart-2)" strokeWidth={3} dot={{ r: 4, fill: "var(--chart-2)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
