import { createFileRoute, Link } from "@tanstack/react-router";
import { EmptyPage } from "@/components/empty-page";
import { MessageSquare } from "lucide-react";

export const Route = createFileRoute("/chatbot")({
  component: Chatbot,
  head: () => ({ meta: [{ title: "AI Chatbot — Medilume" }] }),
});

function Chatbot() {
  return (
    <EmptyPage
      title="AI Chatbot"
      subtitle="Omnichannel conversations across web, WhatsApp & social"
      icon={MessageSquare}
      message="Connect WhatsApp, web chat or Instagram from Settings → Integrations to start receiving conversations here."
      cta={
        <Link to="/settings" className="h-10 px-5 rounded-lg bg-gradient-brand text-white text-sm font-medium shadow-glow inline-flex items-center">
          Go to integrations
        </Link>
      }
    />
  );
}
