import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader, SectionCard, Badge } from "@/components/ui-bits";
import { MessageSquare, Send, Sparkles, Bot, User, Smile, Paperclip, Phone, Globe, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/chatbot")({
  component: Chatbot,
  head: () => ({ meta: [{ title: "AI Chatbot — Medilume" }] }),
});

const conversations = [
  { name: "Sara Khan", channel: "WhatsApp", last: "Yes, book me for tomorrow 10am", time: "2m", unread: 2, active: true },
  { name: "Mohit Bansal", channel: "Website", last: "What are consultation charges?", time: "8m", unread: 0 },
  { name: "Neha Joshi", channel: "Instagram", last: "Need dental cleaning slot", time: "21m", unread: 1 },
  { name: "Anjali Rao", channel: "WhatsApp", last: "Thank you!", time: "1h", unread: 0 },
  { name: "Imran Qureshi", channel: "Messenger", last: "Is Dr. Rao available?", time: "3h", unread: 0 },
];

const messages = [
  { from: "bot", text: "Hi! I'm Medi, your AI care assistant 👋 How can I help you today?", t: "10:21" },
  { from: "user", text: "Hi, I need to book a dermatology appointment", t: "10:22" },
  { from: "bot", text: "Of course! May I know your preferred date and any specific concern (acne, allergies, skin check)?", t: "10:22" },
  { from: "user", text: "Tomorrow if possible. It's about persistent acne.", t: "10:23" },
  { from: "bot", text: "I have these openings with Dr. Iyer (Senior Dermatologist):\n• 10:00 AM\n• 2:30 PM\n• 4:15 PM\n\nWhich works for you?", t: "10:23" },
  { from: "user", text: "Yes, book me for tomorrow 10am", t: "10:24" },
];

const channelIcon = { WhatsApp: MessageCircle, Website: Globe, Instagram: MessageSquare, Messenger: MessageSquare, Voice: Phone } as const;

function Chatbot() {
  return (
    <AppShell>
      <PageHeader title="AI Chatbot" subtitle="Omnichannel conversations across web, WhatsApp, Instagram & Messenger" />

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr_280px] gap-4 h-[calc(100vh-220px)] min-h-[560px]">
        {/* Conversations */}
        <SectionCard className="overflow-hidden flex flex-col" title="Inbox">
          <div className="-mx-5 -mb-5 flex-1 overflow-y-auto">
            {conversations.map((c, i) => {
              const Icon = channelIcon[c.channel as keyof typeof channelIcon];
              return (
                <button key={i} className={`w-full text-left px-5 py-3 border-b hover:bg-muted/40 transition-colors ${c.active ? "bg-primary-soft/60" : ""}`}>
                  <div className="flex items-start gap-3">
                    <div className="h-9 w-9 rounded-full bg-primary-soft grid place-items-center text-xs font-semibold text-primary shrink-0">
                      {c.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center">
                        <div className="font-medium text-sm truncate">{c.name}</div>
                        <div className="text-[10px] text-muted-foreground">{c.time}</div>
                      </div>
                      <div className="text-xs text-muted-foreground truncate mt-0.5">{c.last}</div>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <Icon className="h-3 w-3 text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground">{c.channel}</span>
                        {c.unread > 0 && <span className="ml-auto h-4 min-w-[16px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-semibold grid place-items-center">{c.unread}</span>}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </SectionCard>

        {/* Chat */}
        <div className="rounded-2xl bg-card border shadow-soft flex flex-col overflow-hidden">
          <div className="p-4 border-b flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary-soft grid place-items-center text-sm font-semibold text-primary">SK</div>
            <div>
              <div className="font-semibold">Sara Khan</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-success" /> Active • WhatsApp
              </div>
            </div>
            <div className="ml-auto flex gap-2">
              <Badge tone="primary"><Sparkles className="h-3 w-3" /> AI Handling</Badge>
              <button className="h-8 px-3 rounded-lg border text-sm font-medium hover:bg-muted">Handoff</button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-muted/20 to-transparent">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2.5 ${m.from === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`h-8 w-8 rounded-full grid place-items-center shrink-0 ${m.from === "bot" ? "bg-gradient-brand text-white" : "bg-muted"}`}>
                  {m.from === "bot" ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                </div>
                <div className={`max-w-[70%] ${m.from === "user" ? "items-end" : ""} flex flex-col`}>
                  <div className={`px-4 py-2.5 rounded-2xl text-sm whitespace-pre-line ${m.from === "user" ? "bg-primary text-primary-foreground rounded-tr-sm" : "bg-card border rounded-tl-sm"}`}>
                    {m.text}
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-1 px-1">{m.t}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t">
            <div className="flex items-center gap-2 bg-muted/60 rounded-xl px-3 py-2">
              <button className="text-muted-foreground hover:text-primary"><Paperclip className="h-4 w-4" /></button>
              <input placeholder="Type a message..." className="flex-1 bg-transparent text-sm outline-none" />
              <button className="text-muted-foreground hover:text-primary"><Smile className="h-4 w-4" /></button>
              <button className="h-8 w-8 rounded-lg bg-gradient-brand text-white grid place-items-center shadow-glow">
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* AI Side Panel */}
        <SectionCard title="AI Assistant" subtitle="Real-time intelligence">
          <div className="space-y-4">
            <div className="rounded-xl bg-primary-soft p-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-primary"><Sparkles className="h-3.5 w-3.5" /> SUGGESTED ACTION</div>
              <p className="text-sm mt-1.5">Confirm Dr. Iyer slot for tomorrow 10:00 AM and send confirmation.</p>
              <button className="mt-2 w-full h-8 rounded-lg bg-primary text-primary-foreground text-xs font-medium">Auto-confirm</button>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase text-muted-foreground tracking-wider mb-2">Patient Context</div>
              <ul className="text-sm space-y-1.5">
                <li className="flex justify-between"><span className="text-muted-foreground">Last visit</span><span>Aug 10</span></li>
                <li className="flex justify-between"><span className="text-muted-foreground">Insurance</span><span>HDFC ERGO</span></li>
                <li className="flex justify-between"><span className="text-muted-foreground">Lead score</span><Badge tone="destructive">Hot</Badge></li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase text-muted-foreground tracking-wider mb-2">Detected Intent</div>
              <Badge tone="info">Appointment Booking</Badge>
              <Badge tone="primary">Dermatology</Badge>
            </div>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
