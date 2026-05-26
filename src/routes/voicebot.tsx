import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader, SectionCard, Badge, StatCard } from "@/components/ui-bits";
import { Phone, PhoneIncoming, PhoneOutgoing, Mic, Volume2, PauseCircle, PlayCircle } from "lucide-react";

export const Route = createFileRoute("/voicebot")({
  component: VoiceBot,
  head: () => ({ meta: [{ title: "AI Voice Bot — Medilume" }] }),
});

const calls = [
  { from: "+91 98123 11122", type: "in", intent: "Book appointment", outcome: "Scheduled", duration: "2m 14s", time: "10:42" },
  { from: "+91 98123 33344", type: "in", intent: "Lab report query", outcome: "Resolved", duration: "1m 02s", time: "10:31" },
  { from: "+91 98123 55566", type: "out", intent: "Appointment reminder", outcome: "Confirmed", duration: "0m 48s", time: "10:18" },
  { from: "+91 98123 77788", type: "in", intent: "Emergency", outcome: "Routed to ER", duration: "0m 22s", time: "09:55" },
  { from: "+91 98123 99900", type: "out", intent: "Follow-up", outcome: "Voicemail", duration: "0m 18s", time: "09:40" },
];

function VoiceBot() {
  return (
    <AppShell>
      <PageHeader title="AI Voice Receptionist" subtitle="24/7 automated calling agent across Twilio, VAPI & ElevenLabs" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Calls Handled" value="1,284" delta={22.4} icon={Phone} accent="primary" />
        <StatCard label="Inbound" value="842" delta={14.1} icon={PhoneIncoming} accent="info" />
        <StatCard label="Outbound" value="442" delta={31.8} icon={PhoneOutgoing} accent="success" />
        <StatCard label="Avg Duration" value="1m 38s" delta={-8} icon={Volume2} accent="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
        <SectionCard title="Recent Calls">
          <div className="overflow-x-auto -mx-5">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-y bg-muted/30">
                  <th className="px-5 py-3 font-medium">Number</th>
                  <th className="px-3 py-3 font-medium">Type</th>
                  <th className="px-3 py-3 font-medium">Intent</th>
                  <th className="px-3 py-3 font-medium">Outcome</th>
                  <th className="px-3 py-3 font-medium">Duration</th>
                  <th className="px-5 py-3 font-medium text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {calls.map((c, i) => (
                  <tr key={i} className="hover:bg-muted/30">
                    <td className="px-5 py-3 font-mono text-xs">{c.from}</td>
                    <td className="px-3 py-3">
                      {c.type === "in" ? (
                        <Badge tone="info"><PhoneIncoming className="h-3 w-3" /> Inbound</Badge>
                      ) : (
                        <Badge tone="primary"><PhoneOutgoing className="h-3 w-3" /> Outbound</Badge>
                      )}
                    </td>
                    <td className="px-3 py-3">{c.intent}</td>
                    <td className="px-3 py-3">
                      <Badge tone={c.outcome === "Routed to ER" ? "destructive" : c.outcome === "Voicemail" ? "warning" : "success"}>{c.outcome}</Badge>
                    </td>
                    <td className="px-3 py-3 text-muted-foreground">{c.duration}</td>
                    <td className="px-5 py-3 text-right text-muted-foreground">{c.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <SectionCard title="Live Call Player" subtitle="Aarav Mehta • Appointment confirmation">
          <div className="rounded-xl bg-gradient-brand p-5 text-white">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-white/15 grid place-items-center">
                <Mic className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider opacity-80">Active call</div>
                <div className="font-semibold">+91 98123 45678</div>
              </div>
            </div>
            <div className="mt-5 flex items-end gap-1 h-12">
              {Array.from({ length: 32 }).map((_, i) => (
                <div key={i} className="flex-1 rounded-sm bg-white/80" style={{ height: `${20 + Math.abs(Math.sin(i * 0.7)) * 80}%` }} />
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <button className="h-10 w-10 rounded-full bg-white/15 grid place-items-center hover:bg-white/25"><PauseCircle className="h-5 w-5" /></button>
              <div className="text-sm font-mono">01:24 / 02:14</div>
              <button className="h-10 w-10 rounded-full bg-white/15 grid place-items-center hover:bg-white/25"><PlayCircle className="h-5 w-5" /></button>
            </div>
          </div>
          <div className="mt-4 text-sm">
            <div className="text-xs font-semibold uppercase text-muted-foreground tracking-wider mb-2">Transcript</div>
            <div className="space-y-2 max-h-48 overflow-y-auto text-sm">
              <p><b className="text-primary">AI:</b> Hi, this is Medi from Apollo. Calling to confirm your cardiology appointment tomorrow at 9:30 AM.</p>
              <p><b>Patient:</b> Yes that works.</p>
              <p><b className="text-primary">AI:</b> Great! I've confirmed it. Please arrive 15 minutes early. Anything else?</p>
              <p><b>Patient:</b> No, that's all. Thanks.</p>
            </div>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
