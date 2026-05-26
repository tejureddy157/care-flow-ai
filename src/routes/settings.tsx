import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell";
import { PageHeader, SectionCard } from "@/components/ui-bits";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, User, Building2, LogOut } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/settings")({
  component: Settings,
  head: () => ({ meta: [{ title: "Settings — Medilume" }] }),
});

function Settings() {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState(profile?.full_name ?? "");
  const [role, setRole] = useState(profile?.role ?? "staff");
  const [branch, setBranch] = useState(profile?.branch ?? "");

  const save = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error("Not signed in");
      const { error } = await supabase
        .from("profiles")
        .update({ full_name: fullName, role, branch: branch || null })
        .eq("id", user.id);
      if (error) throw error;
    },
    onSuccess: () => toast.success("Profile updated"),
    onError: (e: any) => toast.error(e.message),
  });

  const handleLogout = async () => {
    await signOut();
    navigate({ to: "/login", replace: true });
  };

  return (
    <AppShell>
      <PageHeader title="Settings" subtitle="Manage your profile and account" />

      <div className="max-w-2xl space-y-6">
        <SectionCard title="Profile" subtitle="Update how you appear across the CRM">
          <form
            onSubmit={(e) => { e.preventDefault(); save.mutate(); }}
            className="space-y-4"
          >
            <Field label="Email" icon={<User className="h-4 w-4" />}>
              <input value={user?.email || ""} disabled
                className="w-full h-10 px-3 rounded-lg bg-muted/40 border border-transparent text-sm text-muted-foreground" />
            </Field>
            <Field label="Full name">
              <input value={fullName} onChange={(e) => setFullName(e.target.value)}
                className="w-full h-10 px-3 rounded-lg bg-muted/60 border border-transparent focus:bg-card focus:border-border focus:outline-none text-sm" />
            </Field>
            <Field label="Role">
              <select value={role} onChange={(e) => setRole(e.target.value)}
                className="w-full h-10 px-3 rounded-lg bg-muted/60 border border-transparent focus:bg-card focus:border-border focus:outline-none text-sm">
                <option value="admin">Admin</option>
                <option value="doctor">Doctor</option>
                <option value="receptionist">Receptionist</option>
                <option value="billing">Billing</option>
                <option value="coordinator">Coordinator</option>
                <option value="staff">Staff</option>
              </select>
            </Field>
            <Field label="Branch" icon={<Building2 className="h-4 w-4" />}>
              <input value={branch} onChange={(e) => setBranch(e.target.value)} placeholder="Your branch"
                className="w-full h-10 px-3 rounded-lg bg-muted/60 border border-transparent focus:bg-card focus:border-border focus:outline-none text-sm" />
            </Field>
            <button
              type="submit"
              disabled={save.isPending}
              className="h-10 px-5 rounded-lg bg-gradient-brand text-white text-sm font-medium shadow-glow inline-flex items-center gap-2 disabled:opacity-60"
            >
              {save.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              Save changes
            </button>
          </form>
        </SectionCard>

        <SectionCard title="Session">
          <button
            onClick={handleLogout}
            className="h-10 px-4 rounded-lg border bg-card text-sm font-medium inline-flex items-center gap-2 text-destructive hover:bg-destructive/10"
          >
            <LogOut className="h-4 w-4" /> Log out
          </button>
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
