import {createFileRoute} from '@tanstack/react-router';
import {IntelligenceRadar} from '@/components/intelligence/radar';
import {snapshotOptions} from '@/lib/queries';
import {ModuleError,ModuleNotFound} from '@/components/intelligence/shared';
export const Route=createFileRoute('/intelligence')({
 loader:({context})=>context.queryClient.ensureQueryData(snapshotOptions()),
 head:()=>({meta:[{title:'Intelligence Radar | ANTIBIO-GUARD X'},{name:'description',content:'Evidence-based deterministic surveillance insights.'},{property:'og:title',content:'Intelligence Radar | ANTIBIO-GUARD X'},{property:'og:description',content:'Evidence-based deterministic surveillance insights.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:IntelligenceRadar,errorComponent:ModuleError,notFoundComponent:ModuleNotFound,
});
