import type {SnapshotData} from './snapshot-types';
import type {Json} from '@/integrations/supabase/types';
async function api<T>(path:string,body?:unknown):Promise<T>{const response=await fetch(`/api/${path}`,body===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const result=await response.json();if(!response.ok)throw new Error(typeof result.detail==='string'?result.detail:'Request failed. Check input and retry.');return result as T;}
export const getSnapshot=()=>api<SnapshotData>('snapshot');
export const returnCulture=({data}:{data:{cultureId:string;demo:true}})=>api<Json>(`cultures/${data.cultureId}/simulate-result`,{demo:data.demo});
export const registerCulture=({data}:{data:{wardId:'ICU'|'EMER'|'MED'|'SURG'|'PAED'|'ONC';specimen:'Urine'|'Blood'|'Respiratory'|'Wound swab';demo:true}})=>api<Json>('cultures',data);
export const importDataset=({data}:{data:{csv:string;filename:string;demo:true}})=>api<Json>('datasets/import',data);
export const resetDataset=({data}:{data:{confirmation:'RESET SYNTHETIC DATA'}})=>api<Json>('demo/reset',data);
