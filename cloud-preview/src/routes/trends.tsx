import {createFileRoute} from '@tanstack/react-router';
import {z} from 'zod';
import {Trends} from '@/components/intelligence/trends';
import {snapshotOptions} from '@/lib/queries';
import {ModuleError,ModuleNotFound} from '@/components/intelligence/shared';
export const Route=createFileRoute('/trends')({
 validateSearch:z.object({ward:z.string().optional(),organism:z.string().optional()}),
 loader:({context})=>context.queryClient.ensureQueryData(snapshotOptions()),
 head:()=>({meta:[{title:'Resistance Time Machine | ANTIBIO-GUARD X'},{name:'description',content:'Explore descriptive historical resistance with uncertainty.'},{property:'og:title',content:'Resistance Time Machine | ANTIBIO-GUARD X'},{property:'og:description',content:'Explore descriptive historical resistance with uncertainty.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:Page,errorComponent:ModuleError,notFoundComponent:ModuleNotFound,
});
function Page(){const search=Route.useSearch(),navigate=Route.useNavigate();return <Trends ward={search.ward??''} organism={search.organism??''} onFilter={(key,value)=>navigate({search:prev=>({...prev,[key]:value||undefined})})}/>;}
