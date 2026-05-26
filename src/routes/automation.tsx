import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader, SectionCard, Badge } from "@/components/ui-bits";
import { Zap, Play, Plus, MessageSquare, Calendar, Mail, GitBranch, Webhook, CheckCircle2, Clock } from "lucide-react";

export const Route = createFileRoute("/automation")({
  component: Automation,
  head: () => ({ meta: [{ title: "Automations — Medilume" }] }),
});

const workflows = [
  { name: "Appointment Reminder (24h)", trigger: "Appointment scheduled", runs: "8,420", active: true, success: 98.4 },
  { name: "Post-visit Feedback Request", trigger: "Visit completed", runs: "3,210", active: true, success: 92.1 },
  { name: "Inactive Patient Re-engagement", trigger: "No visit in 6 months", runs: "1,840", active: true, success: 21.3 },
  { name: "Birthday Greeting", trigger: "Patient birthday", runs: "642", active: false, success: 100 },
  { name: "Payment Reminder Sequence", trigger: "Invoice unpaid 7d", runs: "412", active: true, success: 64.8 },
];

const node = "rounded-xl border bg-card px-4 py-3 shadow-soft min-w-[200px]";

function Automation() {
  return (
    <AppShell>
      <PageHeader
        title="Automation Engine"
        subtitle="Drag-and-drop workflow builder powered by AI"
        actions={
          <button className="h-10 px-4 rounded-lg bg-gradient-brand text-white text-sm font-medium inline-flex items-center gap-2 shadow-glow">
            <Plus className="h-4 w-4" /> New Workflow
          </button>
        }
      />

      <SectionCard title="Workflow: Appointment Reminder (24h)" subtitle="Active • Last run 2 min ago" className="mb-6">
        <div className="overflow-x-auto py-4 -mx-2 px-2">
          <div className="flex items-stretch gap-3 min-w-max">
            <div className={node + " border-info/40"}>
              <Badge tone="info"><Zap className="h-3 w-3" /> Trigger</Badge>
              <div className="mt-2 font-medium text-sm flex items-center gap-2"><Calendar className="h-4 w-4" /> Appointment scheduled</div>
              <div className="text-xs text-muted-foreground mt-1">Filter: status = confirmed</div>
            </div>
            <Arrow />
            <div className={node}>
              <Badge tone="primary">Wait</Badge>
              <div className="mt-2 font-medium text-sm flex items-center gap-2"><Clock className="h-4 w-4" /> Wait until T - 24h</div>
            </div>
            <Arrow />
            <div className={node + " border-warning/40"}>
              <Badge tone="warning"><GitBranch className="h-3 w-3" /> Branch</Badge>
              <div className="mt-2 text-sm font-medium">Channel preference</div>
              <div className="text-xs text-muted-foreground mt-1">WhatsApp / SMS / Email</div>
            </div>
            <Arrow />
            <div className="flex flex-col gap-3">
              <div className={node + " border-success/40"}>
                <Badge tone="success"><MessageSquare className="h-3 w-3" /> Action</Badge>
                <div className="mt-2 font-medium text-sm">Send WhatsApp template</div>
              </div>
              <div className={node}>
                <Badge tone="info"><Mail className="h-3 w-3" /> Action</Badge>
                <div className="mt-2 font-medium text-sm">Send Email reminder</div>
              </div>
            </div>
            <Arrow />
            <div className={node}>
              <Badge tone="default"><Webhook className="h-3 w-3" /> Webhook</Badge>
              <div className="mt-2 font-medium text-sm">Update CRM activity log</div>
            </div>
            <Arrow />
            <div className={node + " border-success/40"}>
              <Badge tone="success"><CheckCircle2 className="h-3 w-3" /> Complete</Badge>
              <div className="mt-2 text-sm font-medium">Mark run finished</div>
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Active Workflows">
        <div className="overflow-x-auto -mx-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-y bg-muted/30">
                <th className="px-5 py-3 font-medium">Workflow</th>
                <th className="px-3 py-3 font-medium">Trigger</th>
                <th className="px-3 py-3 font-medium">Runs (30d)</th>
                <th className="px-3 py-3 font-medium">Success</th>
                <th className="px-3 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {workflows.map((w, i) => (
                <tr key={i} className="hover:bg-muted/30">
                  <td className="px-5 py-3 font-medium">{w.name}</td>
                  <td className="px-3 py-3 text-muted-foreground">{w.trigger}</td>
                  <td className="px-3 py-3 font-mono">{w.runs}</td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-24 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-success rounded-full" style={{ width: `${w.success}%` }} />
                      </div>
                      <span className="text-xs text-muted-foreground">{w.success}%</span>
                    </div>
                  </td>
                  <td className="px-3 py-3"><Badge tone={w.active ? "success" : "default"}>{w.active ? "Active" : "Paused"}</Badge></td>
                  <td className="px-5 py-3 text-right">
                    <button className="h-8 px-3 rounded-md hover:bg-muted text-xs font-medium inline-flex items-center gap-1.5">
                      <Play className="h-3.5 w-3.5" /> Run
                    </button>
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

function Arrow() {
  return <div className="self-center text-muted-foreground text-2xl">→</div>;
}
