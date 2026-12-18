import {describe,it,expect} from 'vitest';
import {percentage,wilsonInterval,sampleWarning,combine} from '@/lib/analytics';
import {validateCsv,sampleCsv} from '@/lib/csv';
describe('Synthetic surveillance rules',()=>{
 it('calculates resistance from tested observations',()=>expect(percentage(3,12)).toBe(25));
 it('returns missing data rather than an invented percentage',()=>expect(percentage(0,0)).toBeNull());
 it('flags samples below 30 without presenting clinical advice',()=>{expect(sampleWarning(29)).toContain('Small sample');expect(sampleWarning(30)).toBeNull();});
 it('computes Wilson uncertainty including zero resistance',()=>{expect(wilsonInterval(0,10)).toEqual([0,27.8]);expect(wilsonInterval(5,10)).toEqual([23.7,76.3]);});
 it('weights aggregates by observations rather than averages of percentages',()=>expect(combine([{tested:10,resistant:5,susceptible:4,intermediate:1},{tested:90,resistant:9,susceptible:80,intermediate:1}])).toEqual({tested:100,resistant:14,susceptible:84,intermediate:2}));
 it('accepts a synthetic CSV',()=>expect(validateCsv(sampleCsv).errors).toEqual([]));
 it('rejects duplicates and invalid categories',()=>{expect(validateCsv(sampleCsv+sampleCsv.split('\n')[1]+'\n').errors[0]).toContain('Duplicate');expect(validateCsv(sampleCsv.replace(',MER,R',',MER,X')).errors.length).toBe(1);});
 it('rejects non-synthetic IDs and mismatched organism panels',()=>{expect(validateCsv(sampleCsv.replaceAll('SYN-DEMO-001','PATIENT-001')).errors.length).toBe(2);expect(validateCsv(sampleCsv.replace(',MER,R',',VAN,R')).errors[0]).toContain('panel');});
});
