ALTER TABLE public.cultures ADD COLUMN is_public_demo boolean NOT NULL DEFAULT false;
ALTER TABLE public.audit_events ADD COLUMN is_public_demo boolean NOT NULL DEFAULT false;
ALTER TABLE public.import_events ADD COLUMN is_public_demo boolean NOT NULL DEFAULT false;
COMMENT ON COLUMN public.cultures.is_public_demo IS 'Explicit trusted designation for public synthetic demo data; new unspecified records are private.';
COMMENT ON COLUMN public.audit_events.is_public_demo IS 'Explicit trusted designation for public synthetic demo history; new unspecified records are private.';
COMMENT ON COLUMN public.import_events.is_public_demo IS 'Explicit trusted designation for public synthetic import history; new unspecified records are private.';
UPDATE public.cultures SET is_public_demo=true WHERE origin IN ('seed','import') AND sample_id ~ '^(AGX-[0-9]{4}|AGX-P[0-9]{3}|SYN-[A-Z0-9-]{1,40})$';
UPDATE public.audit_events SET is_public_demo=true WHERE metadata->>'provenance'='synthetic' AND action IN ('dataset.seeded','dataset.reset','dataset.imported','culture.registered','culture.result_returned');
UPDATE public.import_events SET is_public_demo=true WHERE details->>'provenance'='synthetic';
ALTER POLICY "Synthetic cultures are publicly readable" ON public.cultures USING (is_public_demo);
ALTER POLICY "Synthetic audit events are publicly readable" ON public.audit_events USING (is_public_demo);
ALTER POLICY "Synthetic import history is publicly readable" ON public.import_events USING (is_public_demo);
ALTER POLICY "Synthetic susceptibilities are publicly readable" ON public.susceptibilities USING (EXISTS (SELECT 1 FROM public.cultures c WHERE c.id = susceptibilities.culture_id AND c.is_public_demo));
CREATE INDEX IF NOT EXISTS susceptibilities_culture_id_idx ON public.susceptibilities(culture_id);
DO $migration$
DECLARE f text; changed text; fn text;
BEGIN
 FOREACH fn IN ARRAY ARRAY['simulate_culture_result','import_synthetic_observations','reset_demo_dataset'] LOOP
  SELECT pg_get_functiondef(p.oid) INTO STRICT f FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public' AND p.proname=fn;
  changed:=replace(f,'INSERT INTO public.audit_events(','INSERT INTO public.audit_events(is_public_demo,');
  changed:=replace(changed,'INSERT INTO public.import_events(','INSERT INTO public.import_events(is_public_demo,');
  changed:=replace(changed,'INSERT INTO public.cultures(','INSERT INTO public.cultures(is_public_demo,');
  changed:=replace(changed,'VALUES(''culture.result_returned''','VALUES(true,''culture.result_returned''');
  changed:=replace(changed,'VALUES(''dataset.imported''','VALUES(true,''dataset.imported''');
  changed:=replace(changed,'VALUES(''dataset.reset''','VALUES(true,''dataset.reset''');
  changed:=replace(changed,'VALUES(''synthetic_baseline.csv''','VALUES(true,''synthetic_baseline.csv''');
  changed:=replace(changed,'VALUES(left(p_filename,120)','VALUES(true,left(p_filename,120)');
  changed:=replace(changed,'VALUES(sample,r->>','VALUES(true,sample,r->>');
  IF changed=f THEN RAISE EXCEPTION 'Expected demo insert missing in %',fn; END IF;
  EXECUTE changed;
 END LOOP;
END $migration$;