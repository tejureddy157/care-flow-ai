import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader, SectionCard, Badge } from "@/components/ui-bits";
import { Bell, Lock, Plug, Users, Globe2, CreditCard, Building2, Check } from "lucide-react";

export const Route = createFileRoute("/settings")({
  component: Settings,
  head: () => ({ meta: [{ title: "Settings — Medilume" }] }),
});

const integrations = [
  { name: "WhatsApp Cloud API", desc: "Bi-directional patient messaging", connected: true },
  { name: "Twilio Voice", desc: "AI voice receptionist & calls", connected: true },
  { name: "Razorpay", desc: "Online payments & invoicing", connected: true },
  { name: "Google Calendar", desc: "Two-way doctor calendar sync", connected: true },
  { name: "OpenAI GPT", desc: "Chatbot & insights engine", connected: true },
  { name: "ElevenLabs", desc: "Natural voice synthesis", connected: false },
  { name: "Athenahealth EHR", desc: "Electronic health records", connected: false },
  { name: "Stripe", desc: "International payments", connected: false },
];

const roles = [
  { role: "Super Admin", users: 2, perms: "Full access" },
  { role: "Hospital Admin", users: 12, perms: "Branch + finance" },
  { role: "Doctor", users: 84, perms: "Consultations, records" },
  { role: "Receptionist", users: 38, perms: "Appointments, leads" },
  { role: "Billing Staff", users: 21, perms: "Invoices, payments" },
  { role: "Coordinator", users: 16, perms: "Lead pipeline" },
  { role: "Marketing", users: 9, perms: "Campaigns, analytics" },
];

const tabs = [
  { icon: Building2, label: "Organization" },
  { icon: Users, label: "Team & Roles" },
  { icon: Plug, label: "Integrations" },
  { icon: Bell, label: "Notifications" },
  { icon: Lock, label: "Security" },
  { icon: CreditCard, label: "Billing & Plan" },
  { icon: Globe2, label: "Localization" },
];

function Settings() {
  return (
    <AppShell>
      <PageHeader title="Settings" subtitle="Configure your organization, team & integrations" />

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
        <nav className="space-y-1 lg:sticky lg:top-20 h-fit">
          {tabs.map((t, i) => {
            const Icon = t.icon;
            return (
              <button key={t.label} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${i === 2 ? "bg-primary-soft text-primary font-medium" : "text-muted-foreground hover:bg-muted"}`}>
                <Icon className="h-4 w-4" /> {t.label}
              </button>
            );
          })}
        </nav>

        <div className="space-y-6">
          <SectionCard title="Integrations" subtitle="Connect your tools and data sources">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {integrations.map((it) => (
                <div key={it.name} className="rounded-xl border p-4 hover:border-primary/40 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-medium">{it.name}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{it.desc}</div>
                    </div>
                    {it.connected ? (
                      <Badge tone="success"><Check className="h-3 w-3" /> Connected</Badge>
                    ) : (
                      <button className="text-xs font-medium text-primary hover:underline">Connect</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Team & Roles" subtitle="Role-based access control">
            <div className="overflow-x-auto -mx-5">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-y bg-muted/30">
                    <th className="px-5 py-3 font-medium">Role</th>
                    <th className="px-3 py-3 font-medium">Members</th>
                    <th className="px-3 py-3 font-medium">Permissions</th>
                    <th className="px-5 py-3 font-medium text-right">Manage</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {roles.map((r) => (
                    <tr key={r.role}>
                      <td className="px-5 py-3 font-medium">{r.role}</td>
                      <td className="px-3 py-3">{r.users}</td>
                      <td className="px-3 py-3 text-muted-foreground">{r.perms}</td>
                      <td className="px-5 py-3 text-right"><button className="text-xs font-medium text-primary hover:underline">Edit</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>
      </div>
    </AppShell>
  );
}
