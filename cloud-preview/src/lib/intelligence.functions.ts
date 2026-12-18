import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { validateCsv } from './csv';
export const getSnapshot=createServerFn({method:'GET'}).handler(async()=>{const {readSnapshot}=await import('./intelligence.server');return readSnapshot();});
export const returnCulture=createServerFn({method:'POST'}).inputValidator(z.object({cultureId:z.string().uuid(),demo:z.literal(true)})).handler(async({data})=>{
  // This public action is intentionally limited to the shared, non-personal synthetic demo.
  const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
  const {data:culture,error:readError}=await supabaseAdmin.from('cultures').select('id,status,origin').eq('id',data.cultureId).eq('is_public_demo',true).single();
  if(readError||!culture||culture.status!=='pending'||culture.origin!=='seed')throw new Error('Select a pending synthetic baseline culture.');
  const {data:result,error}=await supabaseAdmin.rpc('simulate_culture_result',{p_culture_id:data.cultureId});
  if(error)throw new Error('The culture result could not be saved. It may have already returned.');return result;
});
export const registerCulture=createServerFn({method:'POST'}).inputValidator(z.object({wardId:z.enum(['ICU','EMER','MED','SURG','PAED','ONC']),specimen:z.enum(['Urine','Blood','Respiratory','Wound swab']),demo:z.literal(true)})).handler(async({data})=>{
  const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
  const sample_id=`SYN-${crypto.randomUUID().slice(0,8).toUpperCase()}`;
  const {data:result,error}=await supabaseAdmin.from('cultures').insert({sample_id,ward_id:data.wardId,specimen:data.specimen,collected_at:new Date().toISOString(),is_baseline:false,origin:'seed',is_public_demo:true}).select().single();
  if(error)throw new Error('The synthetic culture could not be registered.');
  await supabaseAdmin.from('audit_events').insert({action:'culture.registered',entity_id:result.id,summary:`Registered pending synthetic culture ${sample_id}`,is_public_demo:true});return result;
});
export const resetDataset=createServerFn({method:'POST'}).inputValidator(z.object({confirmation:z.literal('RESET SYNTHETIC DATA')})).handler(async()=>{
  const {supabaseAdmin}=await import('@/integrations/supabase/client.server');const {data,error}=await supabaseAdmin.rpc('reset_demo_dataset');if(error){console.error('Synthetic reset failed:',error.message);throw new Error('Dataset reset failed.');}return data;
});
export const importDataset=createServerFn({method:'POST'}).inputValidator(z.object({csv:z.string().max(150000),filename:z.string().max(120),demo:z.literal(true)})).handler(async({data})=>{
  const validated=validateCsv(data.csv);if(validated.errors.length)throw new Error(validated.errors.slice(0,5).join('\n'));
  const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
  const payload=validated.rows;
  const {data:result,error}=await supabaseAdmin.rpc('import_synthetic_observations',{p_rows:payload,p_filename:data.filename});
  if(error)throw new Error(error.code==='23505'?'A sample ID already exists. Use new SYN- sample IDs.':'Import failed. No records were changed.');return result;
});
