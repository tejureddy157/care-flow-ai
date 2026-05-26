import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader, Badge, SectionCard } from "@/components/ui-bits";
import { Plus, Filter, Phone, MessageSquare, Mail, Sparkles, MoreHorizontal } from "lucide-react";

export const Route = createFileRoute("/leads")({
  component: Leads,
  head: () => ({ meta: [{ title: "Leads — Medilume" }] }),
});

const columns = [
  { id: "new", title: "New Lead", tone: "info" as const, count: 24 },
  { id: "qualified", title: "Qualified", tone: "primary" as const, count: 18 },
  { id: "interested", title: "Interested", tone: "warning" as const, count: 12 },
  { id: "scheduled", title: "Appointment", tone: "success" as const, count: 9 },
  { id: "converted", title: "Converted", tone: "success" as const, count: 31 },
];

const leadsByCol: Record<string, Array<{ name: string; source: string; dept: string; score: "Hot" | "Warm" | "Cold"; phone: string; }>> = {
  new: [
    { name: "Anjali Rao", source: "WhatsApp", dept: "Dermatology", score: "Hot", phone: "+91 98xxx 12" },
    { name: "Mohit Bansal", source: "Google Ads", dept: "Cardiology", score: "Warm", phone: "+91 98xxx 34" },
    { name: "Neha Joshi", source: "Website", dept: "Dental", score: "Cold", phone: "+91 98xxx 56" },
  ],
  qualified: [
    { name: "Rakesh Patel", source: "Voice Bot", dept: "IVF", score: "Hot", phone: "+91 98xxx 78" },
    { name: "Sneha Kapoor", source: "Instagram", dept: "Derma", score: "Warm", phone: "+91 98xxx 90" },
  ],
  interested: [
    { name: "Imran Qureshi", source: "Referral", dept: "Ortho", score: "Hot", phone: "+91 98xxx 11" },
    { name: "Divya Menon", source: "Website", dept: "Cardio", score: "Warm", phone: "+91 98xxx 22" },
  ],
  scheduled: [
    { name: "Sara Khan", source: "Chatbot", dept: "Dermatology", score: "Hot", phone: "+91 98xxx 33" },
  ],
  converted: [
    { name: "Aarav Mehta", source: "Walk-in", dept: "Cardio", score: "Hot", phone: "+91 98xxx 44" },
    { name: "Priya Nair", source: "WhatsApp", dept: "IVF", score: "Hot", phone: "+91 98xxx 55" },
  ],
};

const scoreTone = { Hot: "destructive", Warm: "warning", Cold: "info" } as const;

function Leads() {
  return (
    <AppShell>
      <PageHeader
        title="Lead Pipeline"
        subtitle="AI-qualified leads across every channel"
        actions={
          <>
            <button className="h-10 px-4 rounded-lg border bg-card text-sm font-medium inline-flex items-center gap-2">
              <Filter className="h-4 w-4" /> Filter
            </button>
            <button className="h-10 px-4 rounded-lg bg-gradient-brand text-white text-sm font-medium inline-flex items-center gap-2 shadow-glow">
              <Plus className="h-4 w-4" /> Add Lead
            </button>
          </>
        }
      />

      <SectionCard className="mb-6">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-brand grid place-items-center text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="font-medium">AI Lead Intelligence</div>
            <p className="text-sm text-muted-foreground mt-0.5">
              3 high-intent leads detected from WhatsApp in the last hour. Recommended: assign to senior coordinator.
            </p>
          </div>
          <button className="h-9 px-3 rounded-lg bg-primary/10 text-primary text-sm font-medium">Review</button>
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
        {columns.map((c) => (
          <div key={c.id} className="bg-muted/40 rounded-2xl p-3 min-h-[400px]">
            <div className="flex items-center justify-between px-2 mb-3">
              <div className="flex items-center gap-2">
                <Badge tone={c.tone}>{c.count}</Badge>
                <span className="text-sm font-semibold">{c.title}</span>
              </div>
              <button className="h-7 w-7 rounded-lg hover:bg-card grid place-items-center">
                <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
            <div className="space-y-2">
              {(leadsByCol[c.id] || []).map((l, i) => (
                <div key={i} className="bg-card rounded-xl p-3 border shadow-soft hover:shadow-elevated transition-all">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="font-medium text-sm">{l.name}</div>
                    <Badge tone={scoreTone[l.score]}>{l.score}</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">{l.dept} • {l.source}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{l.phone}</div>
                  <div className="flex items-center gap-1 mt-3 pt-2 border-t">
                    <button className="h-7 w-7 rounded-md hover:bg-muted grid place-items-center text-muted-foreground hover:text-primary">
                      <Phone className="h-3.5 w-3.5" />
                    </button>
                    <button className="h-7 w-7 rounded-md hover:bg-muted grid place-items-center text-muted-foreground hover:text-success">
                      <MessageSquare className="h-3.5 w-3.5" />
                    </button>
                    <button className="h-7 w-7 rounded-md hover:bg-muted grid place-items-center text-muted-foreground hover:text-info">
                      <Mail className="h-3.5 w-3.5" />
                    </button>
                    <div className="ml-auto text-[10px] text-muted-foreground uppercase tracking-wider">AI 92%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
