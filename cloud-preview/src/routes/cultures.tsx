import {createFileRoute} from '@tanstack/react-router';
import {CultureTimeline} from '@/components/intelligence/cultures';
import {snapshotOptions} from '@/lib/queries';
import {ModuleError,ModuleNotFound} from '@/components/intelligence/shared';
export const Route=createFileRoute('/cultures')({
 loader:({context})=>context.queryClient.ensureQueryData(snapshotOptions()),
 head:()=>({meta:[{title:'Culture Timeline | ANTIBIO-GUARD X'},{name:'description',content:'Follow synthetic culture results into explainable resistance intelligence.'},{property:'og:title',content:'Culture Timeline | ANTIBIO-GUARD X'},{property:'og:description',content:'Follow synthetic culture results into explainable resistance intelligence.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:CultureTimeline,errorComponent:ModuleError,notFoundComponent:ModuleNotFound,
});
