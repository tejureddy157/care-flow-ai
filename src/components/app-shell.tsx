import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard, Users, UserPlus, CalendarClock, Stethoscope,
  Receipt, MessagesSquare, PhoneCall, Workflow, BarChart3,
  Sparkles, Settings, Building2, Bell, Search, ChevronDown,
  HeartPulse, ShieldCheck, LogOut, User as UserIcon, Loader2,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useAuth } from "@/hooks/use-auth";

const nav = [
  { group: "Workspace", items: [
    { to: "/", label: "Dashboard", icon: LayoutDashboard },
    { to: "/leads", label: "Leads", icon: UserPlus },
    { to: "/patients", label: "Patients", icon: Users },
    { to: "/appointments", label: "Appointments", icon: CalendarClock },
    { to: "/consultations", label: "Consultations", icon: Stethoscope },
  ]},
  { group: "Engage", items: [
    { to: "/chatbot", label: "AI Chatbot", icon: MessagesSquare },
    { to: "/voicebot", label: "AI Voice Bot", icon: PhoneCall },
    { to: "/automation", label: "Automations", icon: Workflow },
  ]},
  { group: "Finance & Insights", items: [
    { to: "/billing", label: "Billing", icon: Receipt },
    { to: "/analytics", label: "Analytics", icon: BarChart3 },
    { to: "/ai-insights", label: "AI Insights", icon: Sparkles },
  ]},
  { group: "Admin", items: [
    { to: "/branches", label: "Branches", icon: Building2 },
    { to: "/settings", label: "Settings", icon: Settings },
  ]},
];

export function AppShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, profile, loading, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Redirect to /login when not authenticated
  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login", replace: true });
  }, [loading, user, navigate]);

  // Close menu on outside click
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  if (loading || !user) {
    return (
      <div className="min-h-screen grid place-items-center bg-background text-muted-foreground text-sm">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    );
  }

  const displayName = profile?.full_name || user.email?.split("@")[0] || "User";
  const initials = displayName.split(" ").map((s) => s[0]).join("").slice(0, 2).toUpperCase();
  const role = profile?.role || "Member";
  const branch = profile?.branch || "Medilume";

  const handleLogout = async () => {
    setMenuOpen(false);
    await signOut();
    navigate({ to: "/login", replace: true });
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="hidden md:flex w-[240px] lg:w-[260px] flex-col bg-sidebar text-sidebar-foreground">
        <div className="flex items-center gap-2.5 px-5 h-16 border-b border-sidebar-border">
          <div className="h-9 w-9 rounded-xl bg-gradient-brand grid place-items-center shadow-glow">
            <HeartPulse className="h-5 w-5 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <div className="font-display font-semibold text-white tracking-tight">Medilume</div>
            <div className="text-[10px] uppercase tracking-widest text-sidebar-foreground/60">Healthcare CRM</div>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
          {nav.map((g) => (
            <div key={g.group}>
              <div className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/50">
                {g.group}
              </div>
              <ul className="space-y-1">
                {g.items.map((i) => {
                  const active = pathname === i.to;
                  const Icon = i.icon;
                  return (
                    <li key={i.to}>
                      <Link
                        to={i.to}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                          active
                            ? "bg-sidebar-accent text-white shadow-soft"
                            : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-white"
                        }`}
                      >
                        <Icon className="h-4 w-4" strokeWidth={2} />
                        <span>{i.label}</span>
                        {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <div className="m-3 rounded-xl bg-sidebar-accent/60 p-4 border border-sidebar-border">
          <div className="flex items-center gap-2 text-xs text-white/90 font-medium">
            <ShieldCheck className="h-4 w-4 text-emerald-400" /> HIPAA Compliant
          </div>
          <p className="mt-1.5 text-[11px] text-sidebar-foreground/60 leading-relaxed">
            End-to-end encrypted patient data with SOC 2 & ISO 27001 certifications.
          </p>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b bg-card/70 backdrop-blur sticky top-0 z-30 flex items-center px-4 lg:px-8 gap-4">
          <div className="flex-1 max-w-xl relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search patients, appointments, doctors..."
              className="w-full h-10 pl-10 pr-4 rounded-lg bg-muted/60 border border-transparent focus:bg-card focus:border-border focus:outline-none focus:ring-2 focus:ring-ring/30 text-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="h-10 w-10 rounded-lg hover:bg-muted grid place-items-center relative">
              <Bell className="h-4.5 w-4.5 text-muted-foreground" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive ring-2 ring-card" />
            </button>
            <div className="h-8 w-px bg-border" />
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-lg hover:bg-muted"
              >
                <div className="h-8 w-8 rounded-full bg-gradient-brand grid place-items-center text-xs font-semibold text-white">
                  {initials || "U"}
                </div>
                <div className="hidden md:block text-left">
                  <div className="text-sm font-medium leading-tight">{displayName}</div>
                  <div className="text-[11px] text-muted-foreground">{branch} • {role}</div>
                </div>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-xl border bg-card shadow-soft p-1.5 z-50">
                  <div className="px-3 py-2.5 border-b mb-1">
                    <div className="text-sm font-medium truncate">{displayName}</div>
                    <div className="text-xs text-muted-foreground truncate">{user.email}</div>
                  </div>
                  <Link
                    to="/settings"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm hover:bg-muted"
                  >
                    <UserIcon className="h-4 w-4 text-muted-foreground" /> Profile & settings
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm hover:bg-muted text-destructive"
                  >
                    <LogOut className="h-4 w-4" /> Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
