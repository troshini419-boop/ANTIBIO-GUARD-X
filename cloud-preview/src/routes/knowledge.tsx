import {createFileRoute} from '@tanstack/react-router';
import {KnowledgeCentre} from '@/components/intelligence/support';
import {snapshotOptions} from '@/lib/queries';
import {ModuleError,ModuleNotFound} from '@/components/intelligence/shared';
export const Route=createFileRoute('/knowledge')({
 loader:({context})=>context.queryClient.ensureQueryData(snapshotOptions()),
 head:()=>({meta:[{title:'Knowledge Centre | ANTIBIO-GUARD X'},{name:'description',content:'Understand methodology and responsible-use boundaries.'},{property:'og:title',content:'Knowledge Centre | ANTIBIO-GUARD X'},{property:'og:description',content:'Understand methodology and responsible-use boundaries.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:KnowledgeCentre,errorComponent:ModuleError,notFoundComponent:ModuleNotFound,
});
