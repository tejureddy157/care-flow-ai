import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { AppShell } from "@/components/app-shell";
import { PageHeader, SectionCard } from "@/components/ui-bits";

export function EmptyPage({
  title, subtitle, icon: Icon, message, cta,
}: {
  title: string; subtitle?: string; icon: LucideIcon;
  message: string; cta?: ReactNode;
}) {
  return (
    <AppShell>
      <PageHeader title={title} subtitle={subtitle} />
      <SectionCard>
        <div className="py-20 text-center">
          <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-brand grid place-items-center text-white shadow-glow mb-4">
            <Icon className="h-7 w-7" />
          </div>
          <h3 className="font-display text-lg font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto">{message}</p>
          {cta && <div className="mt-5">{cta}</div>}
        </div>
      </SectionCard>
    </AppShell>
  );
}
