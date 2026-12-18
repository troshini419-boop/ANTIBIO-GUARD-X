import {createFileRoute} from '@tanstack/react-router';
import {SimulationChamber} from '@/components/intelligence/support';
import {snapshotOptions} from '@/lib/queries';
import {ModuleError,ModuleNotFound} from '@/components/intelligence/shared';
export const Route=createFileRoute('/simulation')({
 loader:({context})=>context.queryClient.ensureQueryData(snapshotOptions()),
 head:()=>({meta:[{title:'Simulation Chamber | ANTIBIO-GUARD X'},{name:'description',content:'Explore guided synthetic hospital research scenarios.'},{property:'og:title',content:'Simulation Chamber | ANTIBIO-GUARD X'},{property:'og:description',content:'Explore guided synthetic hospital research scenarios.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:SimulationChamber,errorComponent:ModuleError,notFoundComponent:ModuleNotFound,
});
