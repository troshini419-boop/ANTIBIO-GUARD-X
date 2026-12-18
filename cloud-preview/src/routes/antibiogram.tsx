import {createFileRoute} from '@tanstack/react-router';
import {z} from 'zod';
import {Antibiogram} from '@/components/intelligence/antibiogram';
import {snapshotOptions} from '@/lib/queries';
import {ModuleError,ModuleNotFound} from '@/components/intelligence/shared';
export const Route=createFileRoute('/antibiogram')({
 validateSearch:z.object({ward:z.string().optional(),organism:z.string().optional()}),
 loader:({context})=>context.queryClient.ensureQueryData(snapshotOptions()),
 head:()=>({meta:[{title:'Antibiogram Studio | ANTIBIO-GUARD X'},{name:'description',content:'Inspect organism and antibiotic susceptibility evidence.'},{property:'og:title',content:'Antibiogram Studio | ANTIBIO-GUARD X'},{property:'og:description',content:'Inspect organism and antibiotic susceptibility evidence.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:Page,errorComponent:ModuleError,notFoundComponent:ModuleNotFound,
});
function Page(){const search=Route.useSearch(),navigate=Route.useNavigate();return <Antibiogram ward={search.ward??''} organism={search.organism??''} onFilter={(key,value)=>navigate({search:prev=>({...prev,[key]:value||undefined})})}/>;}
