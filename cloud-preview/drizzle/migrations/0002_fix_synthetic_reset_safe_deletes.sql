CREATE OR REPLACE FUNCTION public.reset_demo_dataset()
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE v_removed integer;
BEGIN
  DELETE FROM public.cultures WHERE NOT is_baseline;
  GET DIAGNOSTICS v_removed=ROW_COUNT;
  DELETE FROM public.susceptibilities WHERE culture_id IN (SELECT id FROM public.cultures WHERE baseline_pending);
  UPDATE public.cultures SET status='pending',organism_code=NULL,resulted_at=NULL WHERE baseline_pending;
  DELETE FROM public.audit_events WHERE id IS NOT NULL;
  DELETE FROM public.import_events WHERE id IS NOT NULL;
  INSERT INTO public.audit_events(action,summary,metadata) VALUES('dataset.reset','Restored the synthetic baseline dataset',jsonb_build_object('removedCultures',v_removed,'provenance','synthetic'));
  INSERT INTO public.import_events(filename,status,rows_accepted,rows_rejected,details) VALUES('synthetic_baseline.csv','completed',150,0,'{"source":"deterministic_seed","provenance":"synthetic"}');
  RETURN jsonb_build_object('removedCultures',v_removed,'baselineCultures',150);
END $$;
REVOKE EXECUTE ON FUNCTION public.reset_demo_dataset() FROM public,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.reset_demo_dataset() TO service_role;