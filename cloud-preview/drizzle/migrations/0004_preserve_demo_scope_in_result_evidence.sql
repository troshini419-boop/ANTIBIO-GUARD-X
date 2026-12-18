DO $migration$
DECLARE f text; changed text;
BEGIN
 SELECT pg_get_functiondef('public.simulate_culture_result(uuid)'::regprocedure) INTO f;
 changed:=replace(f,'WHERE id=p_culture_id AND status=''pending'' FOR UPDATE','WHERE id=p_culture_id AND status=''pending'' AND is_public_demo FOR UPDATE');
 changed:=replace(changed,'SELECT tested,resistant INTO v_before FROM public.antibiogram_summary
      WHERE ward_id=v_culture.ward_id AND organism_code=v_organism AND antibiotic_code=v_antibiotic;', 'SELECT count(s.id)::integer AS tested, count(s.id) FILTER (WHERE s.result=''R'')::integer AS resistant INTO v_before FROM public.susceptibilities s JOIN public.cultures c ON c.id=s.culture_id WHERE c.is_public_demo AND c.status=''returned'' AND c.ward_id=v_culture.ward_id AND c.organism_code=v_organism AND s.antibiotic_code=v_antibiotic;');
 IF changed=f OR position('FROM public.antibiogram_summary' IN changed)>0 THEN RAISE EXCEPTION 'Expected result evidence query missing'; END IF;
 EXECUTE changed;
END $migration$;