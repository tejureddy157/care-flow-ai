import { createFileRoute } from "@tanstack/react-router";
import { EmptyPage } from "@/components/empty-page";
import { Sparkles } from "lucide-react";

export const Route = createFileRoute("/ai-insights")({
  component: AIInsights,
  head: () => ({ meta: [{ title: "AI Insights — Medilume" }] }),
});

function AIInsights() {
  return (
    <EmptyPage
      title="AI Insights Engine"
      icon={Sparkles}
      subtitle="Predictive intelligence for your network"
      message="Once you have patient visits, leads and invoices flowing, the AI will surface churn risk, no-show predictions, conversion opportunities and revenue forecasts here."
    />
  );
}
