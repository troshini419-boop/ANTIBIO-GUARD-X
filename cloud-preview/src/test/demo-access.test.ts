// Live integration checks require the preview's existing Cloud environment.
// Fixture checks also require SECURITY_RLS_FIXTURES=1 and the four temporary
// synthetic rows documented by their identifiers below. Remove them afterwards.
import { afterAll, describe, expect, it } from 'vitest';
import postgres from 'postgres';

const configured = !!process.env['PGHOST'] && !!process.env['SUPABASE_URL'] && !!process.env['SUPABASE_PUBLISHABLE_KEY'];
const sql = configured ? postgres({host:process.env['PGHOST'],port:Number(process.env['PGPORT'] ?? 5432),database:process.env['PGDATABASE'],username:process.env['PGUSER'],password:process.env['PGPASSWORD'],max:1,ssl:'require'}) : undefined;
afterAll(async () => { await sql?.end(); });

async function publicRows(table:string, query:string) {
  const response=await fetch(`${process.env['SUPABASE_URL']}/rest/v1/${table}?${query}`, {headers:{apikey:process.env['SUPABASE_PUBLISHABLE_KEY']!}});
  expect(response.status).toBe(200);
  return response.json();
}

describe.skipIf(!configured)('explicit public synthetic demo access', () => {
  for (const table of ['cultures','audit_events','import_events']) {
    it(`${table} defaults private and requires explicit demo designation`, async () => {
      const columns=await sql!`select column_default from information_schema.columns where table_schema='public' and table_name=${table} and column_name='is_public_demo'`;
      expect(columns).toHaveLength(1);
      expect(columns[0]?.['column_default']).toBe('false');
      const policies=await sql!`select qual from pg_policies where schemaname='public' and tablename=${table} and cmd='SELECT'`;
      expect(policies).toHaveLength(1);
      expect(policies[0]?.['qual']).toBe('is_public_demo');
      const rows=await publicRows(table,'select=id,is_public_demo&limit=1');
      expect(rows).toHaveLength(1);
      expect(rows[0].is_public_demo).toBe(true);
    });
  }
  it('susceptibility reads require a designated demo parent', async () => {
    const policies=await sql!`select qual from pg_policies where schemaname='public' and tablename='susceptibilities' and cmd='SELECT'`;
    expect(policies).toHaveLength(1);
    expect(policies[0]?.['qual']).toContain('c.id = susceptibilities.culture_id');
    expect(policies[0]?.['qual']).toContain('c.is_public_demo');
    expect(await publicRows('susceptibilities','select=id&limit=1')).toHaveLength(1);
  });
  it('public aggregates and result evidence exclude undesignated cultures', async () => {
    const expected=await sql!`select count(s.id)::integer as tested from public.susceptibilities s join public.cultures c on c.id=s.culture_id where c.is_public_demo`;
    const wards=await publicRows('ward_summary','select=tested_results');
    expect(wards.reduce((total:number,ward:{tested_results:number})=>total+ward.tested_results,0)).toBe(expected[0]?.['tested']);
    const definitions=await sql!`select pg_get_functiondef('public.simulate_culture_result(uuid)'::regprocedure) as definition`;
    expect(definitions[0]?.['definition']).toContain("AND status='pending' AND is_public_demo FOR UPDATE");
    expect(definitions[0]?.['definition']).toContain("WHERE c.is_public_demo AND c.status='returned'");
  });
  describe.skipIf(process.env['SECURITY_RLS_FIXTURES'] !== '1')('private fixture isolation', () => {
    for (const [table,id] of [['cultures','00000000-0000-4000-8000-000000000901'],['susceptibilities','00000000-0000-4000-8000-000000000902'],['audit_events','00000000-0000-4000-8000-000000000903'],['import_events','00000000-0000-4000-8000-000000000904']]) {
      it(`${table} hides an existing undesignated record`, async () => {
        const existing=await sql!`select id from ${sql!(table!)} where id=${id!}`;
        expect(existing).toHaveLength(1); // Prevent a vacuous missing-row success.
        expect(await publicRows(table!,`select=id&id=eq.${id}`)).toEqual([]);
      });
    }
  });
});