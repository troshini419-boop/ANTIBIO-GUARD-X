CREATE OR REPLACE FUNCTION public.import_synthetic_observations(p_rows jsonb,p_filename text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r jsonb; sample text; culture_uuid uuid; previous jsonb; seen jsonb:='{}'; new_cultures integer:=0; observations integer:=0;
BEGIN
 IF jsonb_typeof(p_rows)<>'array' OR jsonb_array_length(p_rows)<1 OR jsonb_array_length(p_rows)>500 THEN RAISE EXCEPTION 'Expected 1 to 500 observations'; END IF;
 FOR r IN SELECT value FROM jsonb_array_elements(p_rows) LOOP
  sample:=r->>'sample_id';
  IF sample !~ '^SYN-[A-Z0-9-]{1,40}$' OR r->>'ward_id' NOT IN ('ICU','EMER','MED','SURG','PAED','ONC') OR r->>'organism_code' NOT IN ('ECOL','KLEB','PSEU','SAUR') OR r->>'result' NOT IN ('S','I','R') OR r->>'specimen' NOT IN ('Urine','Blood','Respiratory','Wound swab') THEN RAISE EXCEPTION 'Invalid synthetic observation'; END IF;
  IF (r->>'organism_code' IN ('ECOL','KLEB') AND r->>'antibiotic_code' NOT IN ('MER','CRO','CIP','GEN','TZP','COL')) OR (r->>'organism_code'='PSEU' AND r->>'antibiotic_code' NOT IN ('MER','CIP','GEN','TZP','COL')) OR (r->>'organism_code'='SAUR' AND r->>'antibiotic_code' NOT IN ('CIP','GEN','VAN','LZD')) THEN RAISE EXCEPTION 'Invalid organism panel'; END IF;
  previous:=seen->sample;
  IF previous IS NULL THEN
   INSERT INTO public.cultures(sample_id,ward_id,organism_code,specimen,status,collected_at,resulted_at,origin,is_baseline) VALUES(sample,r->>'ward_id',r->>'organism_code',r->>'specimen','returned',(r->>'collected_at')::date,(r->>'collected_at')::date+interval '1 day','import',false) RETURNING id INTO culture_uuid;
   seen:=seen||jsonb_build_object(sample,jsonb_build_object('id',culture_uuid,'ward_id',r->>'ward_id','organism_code',r->>'organism_code','specimen',r->>'specimen','collected_at',r->>'collected_at'));new_cultures:=new_cultures+1;
  ELSE
   IF previous->>'ward_id'<>r->>'ward_id' OR previous->>'organism_code'<>r->>'organism_code' OR previous->>'specimen'<>r->>'specimen' OR previous->>'collected_at'<>r->>'collected_at' THEN RAISE EXCEPTION 'Conflicting culture metadata'; END IF;
   culture_uuid:=(previous->>'id')::uuid;
  END IF;
  INSERT INTO public.susceptibilities(culture_id,antibiotic_code,result) VALUES(culture_uuid,r->>'antibiotic_code',r->>'result');observations:=observations+1;
 END LOOP;
 INSERT INTO public.import_events(filename,status,rows_accepted,details) VALUES(left(p_filename,120),'completed',observations,jsonb_build_object('cultures',new_cultures,'provenance','synthetic'));
 INSERT INTO public.audit_events(action,summary,metadata) VALUES('dataset.imported','Imported '||new_cultures||' synthetic cultures and '||observations||' observations',jsonb_build_object('filename',left(p_filename,120),'cultures',new_cultures,'observations',observations));
 RETURN jsonb_build_object('cultures',new_cultures,'observations',observations);
END $$;
REVOKE EXECUTE ON FUNCTION public.import_synthetic_observations(jsonb,text) FROM public,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.import_synthetic_observations(jsonb,text) TO service_role;