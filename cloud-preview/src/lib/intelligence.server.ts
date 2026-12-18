import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
export function publicClient() {
  const key=process.env['SUPABASE_PUBLISHABLE_KEY']!;
  return createClient<Database>(process.env['SUPABASE_URL']!,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{
    const headers=new Headers(init?.headers);if(key.startsWith('sb_')&&headers.get('Authorization')===`Bearer ${key}`)headers.delete('Authorization');headers.set('apikey',key);return fetch(input,{...init,headers});
  }}});
}
export async function readSnapshot() {
  const db=publicClient();
  const [wards,antibiogram,organisms,antibiotics,pending,cultures] = await Promise.all([
    db.from('ward_summary').select('*').order('id'),db.from('antibiogram_summary').select('*').order('ward_id').order('organism_code').order('antibiotic_code'),
    db.from('organisms').select('*').order('code'),db.from('antibiotics').select('*').order('code'),
    db.from('cultures').select('*').eq('status','pending').order('collected_at',{ascending:false}).limit(30),
    db.from('cultures').select('*',{count:'exact'}).eq('status','returned').order('resulted_at',{ascending:false}).order('id').limit(40),
  ]);
  const [audit,imports] = await Promise.all([db.from('audit_events').select('*').order('created_at',{ascending:false}).limit(40),db.from('import_events').select('*').order('created_at',{ascending:false}).limit(20)]);
  let trends: Database['public']['Views']['trend_summary']['Row'][]=[];let offset=0;
  for(;;){const page=await db.from('trend_summary').select('*').order('month_start').order('ward_id').order('organism_code').order('antibiotic_code').range(offset,offset+499);if(page.error)throw new Error('Unable to load resistance history');if(!page.data?.length)break;trends.push(...page.data);offset+=page.data.length;}
  for(const result of [wards,antibiogram,organisms,antibiotics,pending,cultures,audit,imports])if(result.error)throw new Error('The synthetic surveillance dataset could not be loaded. Please retry.');
  return {wards:wards.data??[],antibiogram:antibiogram.data??[],trends,organisms:organisms.data??[],antibiotics:antibiotics.data??[],pending:pending.data??[],cultures:cultures.data??[],returnedCount:cultures.count??0,audit:audit.data??[],imports:imports.data??[],updatedAt:new Date().toISOString()};
}
