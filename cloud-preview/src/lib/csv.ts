import { z } from 'zod';
export const importRowSchema = z.object({
  sample_id: z.string().regex(/^SYN-[A-Z0-9-]{1,40}$/, 'Sample IDs must start with SYN- and contain only letters, digits or hyphens'),
  ward_id: z.enum(['ICU','EMER','MED','SURG','PAED','ONC']),
  organism_code: z.enum(['ECOL','KLEB','PSEU','SAUR']),
  specimen: z.enum(['Urine','Blood','Respiratory','Wound swab']),
  collected_at: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD').refine(v => !Number.isNaN(Date.parse(v)), 'Invalid date'),
  antibiotic_code: z.enum(['MER','CRO','CIP','GEN','TZP','COL','VAN','LZD']),
  result: z.enum(['S','I','R']),
});
export type ImportRow = z.infer<typeof importRowSchema>;
export const panels: Record<string, string[]> = { ECOL: ['MER','CRO','CIP','GEN','TZP','COL'], KLEB: ['MER','CRO','CIP','GEN','TZP','COL'], PSEU: ['MER','CIP','GEN','TZP','COL'], SAUR: ['CIP','GEN','VAN','LZD'] };
export function parseCsv(text: string): string[][] {
  const rows: string[][] = []; let row: string[] = [], field = '', quoted = false;
  for (let i=0;i<text.length;i++) {
    const c=text[i];
    if (c==='"') { if (quoted && text[i+1]==='"') {field+='"';i++;} else quoted=!quoted; }
    else if(c===','&&!quoted){row.push(field.trim());field='';}
    else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(field.trim());if(row.some(Boolean))rows.push(row);row=[];field='';}
    else field+=c ?? '';
  }
  if(quoted)throw new Error('Unclosed quoted field');
  row.push(field.trim());if(row.some(Boolean))rows.push(row);return rows;
}
export function validateCsv(text: string): { rows: ImportRow[]; errors: string[] } {
  const errors: string[] = [], valid: ImportRow[] = []; let parsed: string[][];
  try {parsed=parseCsv(text);}catch(e){return {rows:[],errors:[e instanceof Error?e.message:'Invalid CSV']};}
  const header=parsed[0]??[];
  const required=['sample_id','ward_id','organism_code','specimen','collected_at','antibiotic_code','result'];
  if(required.some(k=>!header.includes(k)))return {rows:[],errors:[`Required columns: ${required.join(', ')}`]};
  if(parsed.length>501)return {rows:[],errors:['Maximum 500 observations per import']};
  const seen=new Set<string>(), samples=new Map<string,string>();
  parsed.slice(1).forEach((values,index)=>{
    const obj=Object.fromEntries(header.map((k,i)=>[k,values[i]??'']));const result=importRowSchema.safeParse(obj);
    if(!result.success){errors.push(`Row ${index+2}: ${result.error.issues.map(x=>x.message).join('; ')}`);return;}
    const r=result.data,key=`${r.sample_id}:${r.antibiotic_code}`,signature=[r.ward_id,r.organism_code,r.specimen,r.collected_at].join('|');
    if(!(panels[r.organism_code]??[]).includes(r.antibiotic_code)){errors.push(`Row ${index+2}: Antibiotic is not in this organism's synthetic panel`);return;}
    if(seen.has(key)){errors.push(`Row ${index+2}: Duplicate sample/antibiotic observation`);return;}
    if(samples.has(r.sample_id)&&samples.get(r.sample_id)!==signature){errors.push(`Row ${index+2}: Inconsistent culture metadata`);return;}
    seen.add(key);samples.set(r.sample_id,signature);valid.push(r);
  });
  if(parsed.length<2)errors.push('CSV has no observations');
  return {rows:valid,errors};
}
export const sampleCsv = 'sample_id,ward_id,organism_code,specimen,collected_at,antibiotic_code,result\nSYN-DEMO-001,ICU,KLEB,Blood,2026-12-17,MER,R\nSYN-DEMO-001,ICU,KLEB,Blood,2026-12-17,CIP,S\n';
