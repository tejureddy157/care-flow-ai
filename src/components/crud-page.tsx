import { useState, type ReactNode } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Search, Pencil, Trash2, Loader2, Inbox } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { AppShell } from "@/components/app-shell";
import { PageHeader, SectionCard } from "@/components/ui-bits";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "number" | "textarea" | "select" | "datetime-local" | "date" | "email" | "tel";
  required?: boolean;
  options?: { value: string; label: string }[];
  placeholder?: string;
  step?: string;
  full?: boolean;
};

export type ColumnDef<T> = {
  key: string;
  label: string;
  render?: (row: T) => ReactNode;
  className?: string;
};

type Props<T extends { id: string }> = {
  table: string;
  title: string;
  subtitle?: string;
  singular: string;
  columns: ColumnDef<T>[];
  fields: FieldDef[];
  defaultValues: Record<string, any>;
  orderBy?: string;
  searchKeys?: string[];
  topActions?: ReactNode;
  emptyHint?: string;
};

export function CrudPage<T extends { id: string; [k: string]: any }>(props: Props<T>) {
  const {
    table, title, subtitle, singular, columns, fields, defaultValues,
    orderBy = "created_at", searchKeys = [], emptyHint,
  } = props;
  const qc = useQueryClient();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<T | null>(null);
  const [confirmDel, setConfirmDel] = useState<T | null>(null);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState<Record<string, any>>(defaultValues);

  const { data = [], isLoading } = useQuery<T[]>({
    queryKey: [table],
    queryFn: async () => {
      const { data, error } = await supabase.from(table as any).select("*").order(orderBy, { ascending: false });
      if (error) throw error;
      return (data as unknown as T[]) || [];
    },
  });

  const upsertM = useMutation({
    mutationFn: async (payload: Record<string, any>) => {
      const clean: Record<string, any> = {};
      for (const f of fields) {
        let v = payload[f.name];
        if (v === "" || v === undefined) v = null;
        if (f.type === "number" && v !== null) v = Number(v);
        clean[f.name] = v;
      }
      if (editing) {
        const { error } = await supabase.from(table as any).update(clean).eq("id", editing.id);
        if (error) throw error;
      } else {
        clean.created_by = user?.id ?? null;
        const { error } = await supabase.from(table as any).insert(clean);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [table] });
      toast.success(editing ? `${singular} updated` : `${singular} created`);
      setOpen(false); setEditing(null); setForm(defaultValues);
    },
    onError: (e: any) => toast.error(e.message || "Failed to save"),
  });

  const delM = useMutation({
    mutationFn: async (row: T) => {
      const { error } = await supabase.from(table as any).delete().eq("id", row.id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [table] });
      toast.success(`${singular} deleted`);
      setConfirmDel(null);
    },
    onError: (e: any) => toast.error(e.message || "Failed to delete"),
  });

  const openAdd = () => { setEditing(null); setForm(defaultValues); setOpen(true); };
  const openEdit = (row: T) => {
    setEditing(row);
    const seed: Record<string, any> = {};
    for (const f of fields) {
      let v = row[f.name];
      if (f.type === "datetime-local" && v) v = new Date(v).toISOString().slice(0, 16);
      if (f.type === "date" && v) v = String(v).slice(0, 10);
      seed[f.name] = v ?? "";
    }
    setForm(seed); setOpen(true);
  };

  const filtered = search && searchKeys.length
    ? data.filter((r) => searchKeys.some((k) => String(r[k] ?? "").toLowerCase().includes(search.toLowerCase())))
    : data;

  return (
    <AppShell>
      <PageHeader
        title={title}
        subtitle={subtitle}
        actions={
          <>
            {props.topActions}
            <button
              onClick={openAdd}
              className="h-10 px-4 rounded-lg bg-gradient-brand text-white text-sm font-medium inline-flex items-center gap-2 shadow-glow hover:opacity-95"
            >
              <Plus className="h-4 w-4" /> Add {singular}
            </button>
          </>
        }
      />

      <SectionCard>
        {searchKeys.length > 0 && (
          <div className="mb-4 relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${title.toLowerCase()}...`}
              className="w-full h-10 pl-10 pr-3 rounded-lg bg-muted/60 border border-transparent focus:bg-card focus:border-border focus:outline-none text-sm"
            />
          </div>
        )}

        {isLoading ? (
          <div className="py-16 grid place-items-center text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-muted grid place-items-center text-muted-foreground mb-3">
              <Inbox className="h-6 w-6" />
            </div>
            <div className="font-medium">No {title.toLowerCase()} yet</div>
            <p className="text-sm text-muted-foreground mt-1 max-w-sm mx-auto">
              {emptyHint || `Click "Add ${singular}" to create your first record.`}
            </p>
            <button
              onClick={openAdd}
              className="mt-4 h-10 px-4 rounded-lg bg-gradient-brand text-white text-sm font-medium inline-flex items-center gap-2 shadow-glow"
            >
              <Plus className="h-4 w-4" /> Add {singular}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto -mx-5">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-y bg-muted/30">
                  {columns.map((c) => (
                    <th key={c.key} className={`px-3 py-3 font-medium first:pl-5 ${c.className || ""}`}>{c.label}</th>
                  ))}
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-muted/30">
                    {columns.map((c) => (
                      <td key={c.key} className={`px-3 py-3 first:pl-5 ${c.className || ""}`}>
                        {c.render ? c.render(row) : String(row[c.key] ?? "—")}
                      </td>
                    ))}
                    <td className="px-5 py-3 text-right">
                      <div className="inline-flex gap-1">
                        <button
                          onClick={() => openEdit(row)}
                          className="h-8 w-8 rounded-md hover:bg-muted grid place-items-center text-muted-foreground hover:text-primary"
                          aria-label="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setConfirmDel(row)}
                          className="h-8 w-8 rounded-md hover:bg-muted grid place-items-center text-muted-foreground hover:text-destructive"
                          aria-label="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </SectionCard>

      <Sheet open={open} onOpenChange={(v) => { if (!v) { setOpen(false); setEditing(null); } }}>
        <SheetContent className="w-full sm:max-w-md overflow-y-auto">
          <SheetHeader>
            <SheetTitle>{editing ? `Edit ${singular}` : `New ${singular}`}</SheetTitle>
            <SheetDescription>
              {editing ? `Update the details below.` : `Fill in the details to create a new ${singular.toLowerCase()}.`}
            </SheetDescription>
          </SheetHeader>

          <form
            onSubmit={(e) => { e.preventDefault(); upsertM.mutate(form); }}
            className="mt-6 space-y-4"
          >
            {fields.map((f) => (
              <div key={f.name}>
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {f.label}{f.required && <span className="text-destructive ml-0.5">*</span>}
                </label>
                {f.type === "textarea" ? (
                  <textarea
                    required={f.required}
                    value={form[f.name] ?? ""}
                    onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                    placeholder={f.placeholder}
                    rows={3}
                    className="mt-1.5 w-full px-3 py-2 rounded-lg bg-muted/60 border border-transparent focus:bg-card focus:border-border focus:outline-none focus:ring-2 focus:ring-ring/30 text-sm"
                  />
                ) : f.type === "select" ? (
                  <select
                    required={f.required}
                    value={form[f.name] ?? ""}
                    onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                    className="mt-1.5 w-full h-10 px-3 rounded-lg bg-muted/60 border border-transparent focus:bg-card focus:border-border focus:outline-none focus:ring-2 focus:ring-ring/30 text-sm"
                  >
                    <option value="">Select…</option>
                    {f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                ) : (
                  <input
                    required={f.required}
                    type={f.type || "text"}
                    step={f.step}
                    value={form[f.name] ?? ""}
                    onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                    placeholder={f.placeholder}
                    className="mt-1.5 w-full h-10 px-3 rounded-lg bg-muted/60 border border-transparent focus:bg-card focus:border-border focus:outline-none focus:ring-2 focus:ring-ring/30 text-sm"
                  />
                )}
              </div>
            ))}

            <div className="flex gap-2 pt-4">
              <button
                type="button"
                onClick={() => { setOpen(false); setEditing(null); }}
                className="flex-1 h-10 rounded-lg border bg-card text-sm font-medium hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={upsertM.isPending}
                className="flex-1 h-10 rounded-lg bg-gradient-brand text-white text-sm font-medium shadow-glow disabled:opacity-60 inline-flex items-center justify-center gap-2"
              >
                {upsertM.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                {editing ? "Save changes" : `Create ${singular}`}
              </button>
            </div>
          </form>
        </SheetContent>
      </Sheet>

      <AlertDialog open={!!confirmDel} onOpenChange={(v) => !v && setConfirmDel(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this {singular.toLowerCase()}?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The record will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => { e.preventDefault(); if (confirmDel) delM.mutate(confirmDel); }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {delM.isPending ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppShell>
  );
}
