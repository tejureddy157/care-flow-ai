-- Shared updated_at trigger already exists: public.touch_updated_at()

-- BRANCHES
create table public.branches (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text,
  address text,
  phone text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.branches enable row level security;
create policy "auth read branches" on public.branches for select to authenticated using (true);
create policy "auth insert branches" on public.branches for insert to authenticated with check (auth.uid() is not null);
create policy "auth update branches" on public.branches for update to authenticated using (true);
create policy "auth delete branches" on public.branches for delete to authenticated using (true);
create trigger trg_branches_updated before update on public.branches for each row execute function public.touch_updated_at();

-- LEADS
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  source text,
  department text,
  score text not null default 'Warm',
  status text not null default 'new',
  notes text,
  assigned_to text,
  branch_id uuid references public.branches(id) on delete set null,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.leads enable row level security;
create policy "auth read leads" on public.leads for select to authenticated using (true);
create policy "auth insert leads" on public.leads for insert to authenticated with check (auth.uid() is not null);
create policy "auth update leads" on public.leads for update to authenticated using (true);
create policy "auth delete leads" on public.leads for delete to authenticated using (true);
create trigger trg_leads_updated before update on public.leads for each row execute function public.touch_updated_at();

-- PATIENTS
create table public.patients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  age int,
  gender text,
  phone text,
  email text,
  department text,
  insurance text,
  status text not null default 'active',
  branch_id uuid references public.branches(id) on delete set null,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.patients enable row level security;
create policy "auth read patients" on public.patients for select to authenticated using (true);
create policy "auth insert patients" on public.patients for insert to authenticated with check (auth.uid() is not null);
create policy "auth update patients" on public.patients for update to authenticated using (true);
create policy "auth delete patients" on public.patients for delete to authenticated using (true);
create trigger trg_patients_updated before update on public.patients for each row execute function public.touch_updated_at();

-- APPOINTMENTS
create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid references public.patients(id) on delete set null,
  patient_name text not null,
  doctor_name text,
  department text,
  branch_id uuid references public.branches(id) on delete set null,
  scheduled_at timestamptz not null,
  duration_min int not null default 30,
  status text not null default 'scheduled',
  notes text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.appointments enable row level security;
create policy "auth read appointments" on public.appointments for select to authenticated using (true);
create policy "auth insert appointments" on public.appointments for insert to authenticated with check (auth.uid() is not null);
create policy "auth update appointments" on public.appointments for update to authenticated using (true);
create policy "auth delete appointments" on public.appointments for delete to authenticated using (true);
create trigger trg_appointments_updated before update on public.appointments for each row execute function public.touch_updated_at();

-- CONSULTATIONS
create table public.consultations (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid references public.patients(id) on delete set null,
  patient_name text not null,
  doctor_name text,
  department text,
  diagnosis text,
  prescription text,
  notes text,
  consulted_at timestamptz not null default now(),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.consultations enable row level security;
create policy "auth read consultations" on public.consultations for select to authenticated using (true);
create policy "auth insert consultations" on public.consultations for insert to authenticated with check (auth.uid() is not null);
create policy "auth update consultations" on public.consultations for update to authenticated using (true);
create policy "auth delete consultations" on public.consultations for delete to authenticated using (true);
create trigger trg_consultations_updated before update on public.consultations for each row execute function public.touch_updated_at();

-- INVOICES
create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid references public.patients(id) on delete set null,
  patient_name text not null,
  amount numeric(12,2) not null default 0,
  status text not null default 'unpaid',
  due_date date,
  description text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.invoices enable row level security;
create policy "auth read invoices" on public.invoices for select to authenticated using (true);
create policy "auth insert invoices" on public.invoices for insert to authenticated with check (auth.uid() is not null);
create policy "auth update invoices" on public.invoices for update to authenticated using (true);
create policy "auth delete invoices" on public.invoices for delete to authenticated using (true);
create trigger trg_invoices_updated before update on public.invoices for each row execute function public.touch_updated_at();

-- AUTOMATIONS
create table public.automations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  trigger text not null,
  action text not null,
  status text not null default 'active',
  description text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.automations enable row level security;
create policy "auth read automations" on public.automations for select to authenticated using (true);
create policy "auth insert automations" on public.automations for insert to authenticated with check (auth.uid() is not null);
create policy "auth update automations" on public.automations for update to authenticated using (true);
create policy "auth delete automations" on public.automations for delete to authenticated using (true);
create trigger trg_automations_updated before update on public.automations for each row execute function public.touch_updated_at();
