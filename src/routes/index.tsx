import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader, StatCard, SectionCard, Badge } from "@/components/ui-bits";
import {
  Users, CalendarCheck, IndianRupee, Activity, Plus, Download,
  Sparkles, Phone, MessageSquare, ArrowUpRight, Clock, Stethoscope,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip,
  BarChart, Bar, PieChart, Pie, Cell,
} from "recharts";

export const Route = createFileRoute("/")({
  component: Dashboard,
  head: () => ({ meta: [{ title: "Dashboard — Medilume Healthcare CRM" }] }),
});

const revenueData = [
  { m: "Jan", revenue: 240, appointments: 180 },
  { m: "Feb", revenue: 310, appointments: 220 },
  { m: "Mar", revenue: 285, appointments: 210 },
  { m: "Apr", revenue: 360, appointments: 260 },
  { m: "May", revenue: 420, appointments: 290 },
  { m: "Jun", revenue: 480, appointments: 340 },
  { m: "Jul", revenue: 530, appointments: 380 },
  { m: "Aug", revenue: 612, appointments: 410 },
];

const sourceData = [
  { name: "Website", value: 38, color: "var(--chart-1)" },
  { name: "WhatsApp", value: 26, color: "var(--chart-3)" },
  { name: "Google Ads", value: 18, color: "var(--chart-2)" },
  { name: "Referrals", value: 12, color: "var(--chart-4)" },
  { name: "Walk-in", value: 6, color: "var(--chart-5)" },
];

const departmentLoad = [
  { d: "Cardio", v: 82 },
  { d: "Ortho", v: 64 },
  { d: "Derma", v: 48 },
  { d: "Dental", v: 71 },
  { d: "IVF", v: 39 },
  { d: "Neuro", v: 55 },
];

const upcoming = [
  { time: "09:30", patient: "Aarav Mehta", doctor: "Dr. Kapoor", dept: "Cardiology", status: "confirmed" },
  { time: "10:00", patient: "Sara Khan", doctor: "Dr. Iyer", dept: "Dermatology", status: "checked-in" },
  { time: "10:45", patient: "Vikram Singh", doctor: "Dr. Rao", dept: "Orthopedics", status: "waiting" },
  { time: "11:15", patient: "Priya Nair", doctor: "Dr. Sen", dept: "IVF", status: "confirmed" },
  { time: "12:00", patient: "Rahul Verma", doctor: "Dr. Kapoor", dept: "Cardiology", status: "confirmed" },
];

const activity = [
  { icon: MessageSquare, color: "text-info", text: "AI Chatbot booked an appointment for Sara Khan", t: "2 min ago" },
  { icon: Phone, color: "text-success", text: "Voice Bot qualified 3 new leads from inbound calls", t: "12 min ago" },
  { icon: Sparkles, color: "text-primary", text: "AI flagged 8 patients at high churn risk", t: "1 hour ago" },
  { icon: CalendarCheck, color: "text-warning-foreground", text: "Follow-up automation triggered for 24 patients", t: "2 hours ago" },
];

function Dashboard() {
  return (
    <AppShell>
      <PageHeader
        title="Good morning, Dr. Riya 👋"
        subtitle="Here's what's happening across your network today."
        actions={
          <>
            <button className="h-10 px-4 rounded-lg border bg-card hover:bg-muted text-sm font-medium inline-flex items-center gap-2">
              <Download className="h-4 w-4" /> Export
            </button>
            <button className="h-10 px-4 rounded-lg bg-gradient-brand text-white text-sm font-medium inline-flex items-center gap-2 shadow-glow hover:opacity-95">
              <Plus className="h-4 w-4" /> New Appointment
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Patients" value="14,829" delta={12.4} icon={Users} accent="primary" />
        <StatCard label="Appointments Today" value="312" delta={8.1} icon={CalendarCheck} accent="info" />
        <StatCard label="Revenue (MTD)" value="₹48.6L" delta={18.7} icon={IndianRupee} accent="success" />
        <StatCard label="Lead Conversion" value="34.2%" delta={-2.3} icon={Activity} accent="warning" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        <SectionCard
          className="xl:col-span-2"
          title="Revenue & Appointments"
          subtitle="Performance over the last 8 months"
          actions={<Badge tone="success">+24% YoY</Badge>}
        >
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-3)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="var(--chart-3)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="m" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
                <Area type="monotone" dataKey="revenue" stroke="var(--chart-1)" strokeWidth={2.5} fill="url(#g1)" />
                <Area type="monotone" dataKey="appointments" stroke="var(--chart-3)" strokeWidth={2.5} fill="url(#g2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Lead Sources" subtitle="Acquisition channels mix">
          <div className="h-44">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={sourceData} dataKey="value" innerRadius={45} outerRadius={70} paddingAngle={3} stroke="none">
                  {sourceData.map((s, i) => <Cell key={i} fill={s.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-3 space-y-2">
            {sourceData.map((s) => (
              <li key={s.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color }} />
                  {s.name}
                </span>
                <span className="font-medium text-muted-foreground">{s.value}%</span>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <SectionCard
          className="xl:col-span-2"
          title="Today's Appointments"
          subtitle="Next 5 upcoming visits"
          actions={<a className="text-sm text-primary font-medium inline-flex items-center gap-1 hover:underline">View all <ArrowUpRight className="h-3.5 w-3.5" /></a>}
        >
          <ul className="divide-y -mx-5">
            {upcoming.map((u, i) => (
              <li key={i} className="flex items-center gap-4 px-5 py-3 hover:bg-muted/40">
                <div className="w-14 text-sm font-semibold text-primary flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {u.time}
                </div>
                <div className="h-9 w-9 rounded-full bg-primary-soft grid place-items-center text-xs font-semibold text-primary">
                  {u.patient.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{u.patient}</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Stethoscope className="h-3 w-3" /> {u.doctor} • {u.dept}
                  </div>
                </div>
                <Badge tone={u.status === "checked-in" ? "success" : u.status === "waiting" ? "warning" : "info"}>
                  {u.status}
                </Badge>
              </li>
            ))}
          </ul>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard title="Department Load" subtitle="Capacity utilization">
            <div className="h-40">
              <ResponsiveContainer>
                <BarChart data={departmentLoad}>
                  <XAxis dataKey="d" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
                  <Bar dataKey="v" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>

          <SectionCard title="AI Activity Feed">
            <ul className="space-y-3">
              {activity.map((a, i) => {
                const Icon = a.icon;
                return (
                  <li key={i} className="flex gap-3">
                    <div className={`h-8 w-8 rounded-lg bg-muted grid place-items-center ${a.color} shrink-0`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="text-sm">
                      <div className="leading-snug">{a.text}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{a.t}</div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </SectionCard>
        </div>
      </div>
    </AppShell>
  );
}
