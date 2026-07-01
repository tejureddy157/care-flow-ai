import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader, SectionCard } from "@/components/ui-bits";
import { Building2, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/settings")({
  component: Settings,
  head: () => ({ meta: [{ title: "Settings — Medilume" }] }),
});

function Settings() {
  return (
    <AppShell>
      <PageHeader title="Settings" subtitle="Workspace preferences and configuration" />

      <div className="max-w-2xl space-y-6">
        <SectionCard title="Workspace" subtitle="Basic details for your organization">
          <div className="space-y-4">
            <Field label="Organization name" icon={<Building2 className="h-4 w-4" />}>
              <input
                defaultValue="Medilume"
                className="w-full h-10 px-3 rounded-lg bg-muted/60 border border-transparent focus:bg-card focus:border-border focus:outline-none text-sm"
              />
            </Field>
            <Field label="Default branch">
              <input
                placeholder="Main Branch"
                className="w-full h-10 px-3 rounded-lg bg-muted/60 border border-transparent focus:bg-card focus:border-border focus:outline-none text-sm"
              />
            </Field>
          </div>
        </SectionCard>

        <SectionCard title="Security" subtitle="Compliance & data protection">
          <div className="flex items-center gap-3 text-sm">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
            <div>
              <div className="font-medium">HIPAA-ready infrastructure</div>
              <div className="text-muted-foreground text-xs">
                End-to-end encrypted patient data with SOC 2 &amp; ISO 27001 certified hosting.
              </div>
            </div>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}

function Field({ label, icon, children }: { label: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
        {icon}{label}
      </label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}
