import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader, SectionCard, Badge, StatCard } from "@/components/ui-bits";
import { IndianRupee, FileText, AlertCircle, TrendingUp, Plus, Download } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

export const Route = createFileRoute("/billing")({
  component: Billing,
  head: () => ({ meta: [{ title: "Billing — Medilume" }] }),
});

const data = Array.from({ length: 14 }, (_, i) => ({ d: `${i + 1}`, v: 80 + Math.round(Math.sin(i) * 30 + i * 12 + Math.random() * 20) }));

const invoices = [
  { id: "INV-2025-0834", patient: "Aarav Mehta", amount: "₹12,400", status: "paid", date: "Aug 18", method: "UPI" },
  { id: "INV-2025-0833", patient: "Sara Khan", amount: "₹4,800", status: "paid", date: "Aug 18", method: "Card" },
  { id: "INV-2025-0832", patient: "Vikram Singh", amount: "₹28,900", status: "due", date: "Aug 17", method: "—" },
  { id: "INV-2025-0831", patient: "Priya Nair", amount: "₹1,42,000", status: "partial", date: "Aug 17", method: "Insurance" },
  { id: "INV-2025-0830", patient: "Rahul Verma", amount: "₹6,200", status: "paid", date: "Aug 16", method: "Cash" },
  { id: "INV-2025-0829", patient: "Anjali Rao", amount: "₹3,400", status: "refunded", date: "Aug 16", method: "UPI" },
];

const tone = { paid: "success", due: "destructive", partial: "warning", refunded: "default" } as const;

function Billing() {
  return (
    <AppShell>
      <PageHeader
        title="Billing & Payments"
        subtitle="Real-time revenue across all branches"
        actions={
          <>
            <button className="h-10 px-4 rounded-lg border bg-card text-sm font-medium inline-flex items-center gap-2"><Download className="h-4 w-4" />Export</button>
            <button className="h-10 px-4 rounded-lg bg-gradient-brand text-white text-sm font-medium inline-flex items-center gap-2 shadow-glow"><Plus className="h-4 w-4" />New Invoice</button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Revenue (MTD)" value="₹48.6L" delta={18.7} icon={IndianRupee} accent="primary" />
        <StatCard label="Collected Today" value="₹2.84L" delta={6.2} icon={TrendingUp} accent="success" />
        <StatCard label="Outstanding" value="₹11.2L" delta={-4.1} icon={AlertCircle} accent="warning" />
        <StatCard label="Invoices (MTD)" value="1,284" delta={9.4} icon={FileText} accent="info" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <SectionCard className="xl:col-span-2" title="Daily Collections" subtitle="Last 14 days">
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-3)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--chart-3)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="d" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
                <Area type="monotone" dataKey="v" stroke="var(--chart-3)" strokeWidth={2.5} fill="url(#bg)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Payment Methods">
          <ul className="space-y-3">
            {[
              { k: "UPI", v: 48, c: "var(--chart-1)" },
              { k: "Card", v: 22, c: "var(--chart-2)" },
              { k: "Insurance", v: 18, c: "var(--chart-3)" },
              { k: "Cash", v: 8, c: "var(--chart-4)" },
              { k: "Net Banking", v: 4, c: "var(--chart-5)" },
            ].map((p) => (
              <li key={p.k}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium">{p.k}</span>
                  <span className="text-muted-foreground">{p.v}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${p.v}%`, background: p.c }} />
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <SectionCard title="Recent Invoices" className="mt-6">
        <div className="overflow-x-auto -mx-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-y bg-muted/30">
                <th className="px-5 py-3 font-medium">Invoice</th>
                <th className="px-3 py-3 font-medium">Patient</th>
                <th className="px-3 py-3 font-medium">Date</th>
                <th className="px-3 py-3 font-medium">Method</th>
                <th className="px-3 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {invoices.map((i) => (
                <tr key={i.id} className="hover:bg-muted/30">
                  <td className="px-5 py-3 font-mono text-xs">{i.id}</td>
                  <td className="px-3 py-3 font-medium">{i.patient}</td>
                  <td className="px-3 py-3 text-muted-foreground">{i.date}</td>
                  <td className="px-3 py-3 text-muted-foreground">{i.method}</td>
                  <td className="px-3 py-3"><Badge tone={tone[i.status as keyof typeof tone]}>{i.status}</Badge></td>
                  <td className="px-5 py-3 text-right font-semibold">{i.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </AppShell>
  );
}
