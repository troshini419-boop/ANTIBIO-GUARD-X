import {createFileRoute} from '@tanstack/react-router';
import {DataWorkspace} from '@/components/intelligence/data';
import {snapshotOptions} from '@/lib/queries';
import {ModuleError,ModuleNotFound} from '@/components/intelligence/shared';
export const Route=createFileRoute('/data')({
 loader:({context})=>context.queryClient.ensureQueryData(snapshotOptions()),
 head:()=>({meta:[{title:'Data & Imports | ANTIBIO-GUARD X'},{name:'description',content:'Validate synthetic CSV data and inspect its provenance.'},{property:'og:title',content:'Data & Imports | ANTIBIO-GUARD X'},{property:'og:description',content:'Validate synthetic CSV data and inspect its provenance.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:DataWorkspace,errorComponent:ModuleError,notFoundComponent:ModuleNotFound,
});
