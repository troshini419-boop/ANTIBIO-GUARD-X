# Actual verification results

Verified 17 December 2026.

| Check | Actual result |
|---|---|
| Hosted TypeScript/platform compilation | build OK |
| Hosted frontend and access-control tests | 18 passed |
| Selected public-record access fixes | Verified; only explicitly designated synthetic demo records are publicly readable |
| Independent frontend dependencies | Bun install succeeded |
| Independent frontend production build | Vite build succeeded |
| Independent frontend tests | 9 passed |
| FastAPI/SQLite integration suite | 6 passed |
| FastAPI startup and seeding | API started; 150 cultures, 756 observations |
| All ten UI modules, hosted and local | Browser checks passed |
| Hosted culture intelligence loop | Result persisted, before/after shown, audit event visible |
| Synthetic CSV import, hosted and local | Validated and persisted in browser |
| Baseline reset, hosted and local | Verified; 756-observation baseline restored |
| JSON report download, hosted and local | Downloaded and parsed; correct baseline totals |
| Mobile navigation, hosted and local | Browser checks passed at 390×844 |
| Compose YAML and build paths | Parsed and checked |
| Docker execution | Not run: Docker is unavailable in this environment |
| Published deployment | Not performed; live preview verified |

API tests cover health, seed counts, derived percentages, all read endpoints, filters/pagination validation, culture persistence, duplicate-return rejection, audit events, registration, reset confirmation, valid CSV import and atomic rollback on invalid/duplicate data.

Frontend calculation tests cover resistance percentages, missing data, sample warnings, Wilson intervals, weighted aggregation, valid synthetic CSV, duplicate/invalid categories, synthetic identifiers and organism panels.

A third-party AnyIO deprecation warning appeared during pytest; all six tests passed. No clinical validation or security certification is claimed.
