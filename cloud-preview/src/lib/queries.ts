import { queryOptions } from '@tanstack/react-query';
import { getSnapshot } from './intelligence.functions';
export const snapshotOptions=()=>queryOptions({queryKey:['intelligence'],queryFn:()=>getSnapshot(),staleTime:15000});
export type Snapshot=Awaited<ReturnType<typeof getSnapshot>>;
export type Ward=Snapshot['wards'][number];
export type Antigram=Snapshot['antibiogram'][number];
