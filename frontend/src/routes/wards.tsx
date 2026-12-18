import {createFileRoute} from '@tanstack/react-router';
import {z} from 'zod';
import {WardExplorer} from '@/components/intelligence/ward-explorer';
import {snapshotOptions} from '@/lib/queries';
import {ModuleError,ModuleNotFound} from '@/components/intelligence/shared';
export const Route=createFileRoute('/wards')({
 validateSearch:z.object({ward:z.string().optional()}),
 loader:({context})=>context.queryClient.ensureQueryData(snapshotOptions()),
 head:()=>({meta:[{title:'Ward Intelligence | ANTIBIO-GUARD X'},{name:'description',content:'Explore and compare synthetic hospital ward resistance.'},{property:'og:title',content:'Ward Intelligence | ANTIBIO-GUARD X'},{property:'og:description',content:'Explore and compare synthetic hospital ward resistance.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:Page,errorComponent:ModuleError,notFoundComponent:ModuleNotFound,
});
function Page(){const search=Route.useSearch(),navigate=Route.useNavigate();return <WardExplorer ward={search.ward??''} onWard={value=>navigate({search:prev=>({...prev,ward:value||undefined})})}/>;}
