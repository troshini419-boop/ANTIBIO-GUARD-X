import type {Database,Json} from '@/integrations/supabase/types';
type Table<N extends keyof Database['public']['Tables']>=Database['public']['Tables'][N]['Row'];
type View<N extends keyof Database['public']['Views']>=Database['public']['Views'][N]['Row'];
export type SnapshotData={wards:View<'ward_summary'>[];antibiogram:View<'antibiogram_summary'>[];trends:View<'trend_summary'>[];organisms:Table<'organisms'>[];antibiotics:Table<'antibiotics'>[];pending:Table<'cultures'>[];cultures:Table<'cultures'>[];returnedCount:number;audit:Table<'audit_events'>[];imports:Table<'import_events'>[];updatedAt:string};
