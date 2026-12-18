import {createFileRoute} from '@tanstack/react-router';
import {AuditHistory} from '@/components/intelligence/support';
import {snapshotOptions} from '@/lib/queries';
import {ModuleError,ModuleNotFound} from '@/components/intelligence/shared';
export const Route=createFileRoute('/audit')({
 loader:({context})=>context.queryClient.ensureQueryData(snapshotOptions()),
 head:()=>({meta:[{title:'Audit History | ANTIBIO-GUARD X'},{name:'description',content:'Trace synthetic culture results, imports and resets.'},{property:'og:title',content:'Audit History | ANTIBIO-GUARD X'},{property:'og:description',content:'Trace synthetic culture results, imports and resets.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:AuditHistory,errorComponent:ModuleError,notFoundComponent:ModuleNotFound,
});
