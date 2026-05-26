import { createFileRoute, Link } from "@tanstack/react-router";
import { EmptyPage } from "@/components/empty-page";
import { PhoneCall } from "lucide-react";

export const Route = createFileRoute("/voicebot")({
  component: VoiceBot,
  head: () => ({ meta: [{ title: "AI Voice Bot — Medilume" }] }),
});

function VoiceBot() {
  return (
    <EmptyPage
      title="AI Voice Receptionist"
      subtitle="24/7 automated calling agent"
      icon={PhoneCall}
      message="Connect a Twilio or ElevenLabs number from Settings to start handling inbound and outbound calls automatically."
      cta={
        <Link to="/settings" className="h-10 px-5 rounded-lg bg-gradient-brand text-white text-sm font-medium shadow-glow inline-flex items-center">
          Configure voice provider
        </Link>
      }
    />
  );
}
