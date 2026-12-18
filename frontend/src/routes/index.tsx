import {createFileRoute} from '@tanstack/react-router';
import {MissionControl} from '@/components/intelligence/dashboard';
import {snapshotOptions} from '@/lib/queries';
import {ModuleError,ModuleNotFound} from '@/components/intelligence/shared';
export const Route=createFileRoute('/')({
 loader:({context})=>context.queryClient.ensureQueryData(snapshotOptions()),
 head:()=>({meta:[{title:'Mission Control | ANTIBIO-GUARD X'},{name:'description',content:'Synthetic ward-level antibiotic resistance command centre.'},{property:'og:title',content:'Mission Control | ANTIBIO-GUARD X'},{property:'og:description',content:'Synthetic ward-level antibiotic resistance command centre.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:MissionControl,errorComponent:ModuleError,notFoundComponent:ModuleNotFound,
});
