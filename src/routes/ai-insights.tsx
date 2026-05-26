import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader, SectionCard, Badge } from "@/components/ui-bits";
import { Sparkles, TrendingDown, AlertTriangle, Brain, Activity, Target } from "lucide-react";

export const Route = createFileRoute("/ai-insights")({
  component: AIInsights,
  head: () => ({ meta: [{ title: "AI Insights — Medilume" }] }),
});

const insights = [
  { icon: TrendingDown, tone: "destructive" as const, title: "Churn risk detected", desc: "142 patients haven't visited in 6+ months and show declining engagement. Estimated revenue at risk: ₹18.4L.", action: "Trigger re-engagement" },
  { icon: AlertTriangle, tone: "warning" as const, title: "No-show prediction", desc: "23 appointments tomorrow have >60% no-show probability based on patient history and weather.", action: "Send extra reminders" },
  { icon: Target, tone: "primary" as const, title: "High-conversion segment", desc: "Leads from Instagram Ads targeting age 28-40 are converting 2.4× better. Suggest budget reallocation.", action: "Update campaign" },
  { icon: Activity, tone: "info" as const, title: "Capacity optimization", desc: "Dr. Iyer (Dermatology) is overbooked by 18%. Dr. Verma has 32% open slots in same speciality.", action: "Rebalance schedule" },
];

const predictions = [
  { metric: "Next month revenue", value: "₹52.4L", confidence: 92, trend: "up" },
  { metric: "Appointment demand", value: "+18%", confidence: 87, trend: "up" },
  { metric: "Churn (next 30d)", value: "84 patients", confidence: 78, trend: "down" },
  { metric: "Lead inflow", value: "5,210", confidence: 84, trend: "up" },
];

function AIInsights() {
  return (
    <AppShell>
      <PageHeader title="AI Insights Engine" subtitle="Predictive intelligence powered by GPT, Claude & Gemini" />

      <SectionCard className="mb-6 overflow-hidden relative">
        <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
        <div className="relative flex items-start gap-4">
          <div className="h-12 w-12 rounded-xl bg-gradient-brand grid place-items-center text-white shadow-glow shrink-0">
            <Brain className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <div className="font-display text-lg font-semibold">This week's intelligence brief</div>
            <p className="text-sm text-muted-foreground mt-1">
              Your network is operating at <b>92% efficiency</b>. Conversion is up <b>+4.2%</b>, but no-show rate ticked up in 2 branches.
              4 actionable opportunities below could unlock an estimated <b className="text-primary">₹6.8L</b> in next-quarter revenue.
            </p>
          </div>
          <button className="h-10 px-4 rounded-lg bg-gradient-brand text-white text-sm font-medium shadow-glow shrink-0">
            Generate full report
          </button>
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        {insights.map((ins, i) => {
          const Icon = ins.icon;
          return (
            <SectionCard key={i}>
              <div className="flex items-start gap-4">
                <div className={`h-11 w-11 rounded-xl grid place-items-center shrink-0 ${
                  ins.tone === "destructive" ? "bg-destructive/10 text-destructive" :
                  ins.tone === "warning" ? "bg-warning/15 text-warning-foreground" :
                  ins.tone === "primary" ? "bg-primary/10 text-primary" :
                  "bg-info/10 text-info"
                }`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{ins.title}</h4>
                    <Badge tone={ins.tone}>{ins.tone === "primary" ? "Opportunity" : ins.tone === "warning" ? "Watch" : ins.tone === "destructive" ? "Risk" : "Insight"}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{ins.desc}</p>
                  <button className="mt-3 text-sm text-primary font-medium hover:underline inline-flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5" /> {ins.action}
                  </button>
                </div>
              </div>
            </SectionCard>
          );
        })}
      </div>

      <SectionCard title="Forecasts" subtitle="30-day predictive model">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {predictions.map((p, i) => (
            <div key={i} className="rounded-xl border p-4 bg-gradient-to-br from-primary-soft/40 to-transparent">
              <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium">{p.metric}</div>
              <div className="mt-2 text-2xl font-display font-semibold">{p.value}</div>
              <div className="mt-2 flex items-center gap-1.5">
                <div className="h-1.5 flex-1 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-brand rounded-full" style={{ width: `${p.confidence}%` }} />
                </div>
                <span className="text-[10px] text-muted-foreground font-medium">{p.confidence}%</span>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </AppShell>
  );
}
