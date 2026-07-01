
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['branches','leads','patients','appointments','consultations','invoices','automations']
  LOOP
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON public.%I TO anon', t);
    EXECUTE format('DROP POLICY IF EXISTS "anon all %I" ON public.%I', t, t);
    EXECUTE format('CREATE POLICY "anon all %I" ON public.%I FOR ALL TO anon USING (true) WITH CHECK (true)', t, t);
  END LOOP;
END $$;

-- Make created_by nullable (was set from auth.uid())
ALTER TABLE public.branches ALTER COLUMN created_by DROP NOT NULL;
ALTER TABLE public.leads ALTER COLUMN created_by DROP NOT NULL;
ALTER TABLE public.patients ALTER COLUMN created_by DROP NOT NULL;
ALTER TABLE public.appointments ALTER COLUMN created_by DROP NOT NULL;
ALTER TABLE public.consultations ALTER COLUMN created_by DROP NOT NULL;
ALTER TABLE public.invoices ALTER COLUMN created_by DROP NOT NULL;
ALTER TABLE public.automations ALTER COLUMN created_by DROP NOT NULL;
