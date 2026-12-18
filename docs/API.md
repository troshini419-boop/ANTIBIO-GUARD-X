# Local API

Run the local API and visit http://localhost:8000/docs for interactive OpenAPI documentation.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Health and synthetic provenance |
| GET | /api/snapshot | Full bounded workspace snapshot |
| GET | /api/dashboard | Derived totals |
| GET | /api/wards | Ward aggregates |
| GET | /api/wards/{id} | Ward detail |
| GET | /api/antibiogram | Organism/antibiotic aggregates; optional ward, organism |
| GET | /api/resistance/trends | Monthly aggregates; optional ward, organism |
| GET | /api/resistance/compare | Descriptive population comparison |
| GET | /api/cultures | Filter by status/ward; page and limit (1–100) |
| POST | /api/cultures | Register synthetic culture |
| POST | /api/cultures/{id}/simulate-result | Return synthetic result atomically |
| GET | /api/insights | Deterministic descriptors |
| GET | /api/audit | Paginated audit events |
| GET | /api/data-quality | Synthetic data checks |
| POST | /api/datasets/import | Atomic validated CSV import |
| POST | /api/demo/reset | Restore baseline |

Result simulation body: `{"demo":true}`.
Culture registration body: `{"wardId":"ICU","specimen":"Blood","demo":true}`.
Import body: `{"csv":"...","filename":"synthetic.csv","demo":true}`.
Reset body: `{"confirmation":"RESET SYNTHETIC DATA"}`.

Validation failures return 422; missing wards return 404; already-returned cultures return 409. CSVs need sample_id, ward_id, organism_code, specimen, collected_at, antibiotic_code, result. New sample IDs must match SYN-[A-Z0-9-]{1,40}. Imports have a 500-observation limit and reject duplicates atomically.

The Lovable preview uses equivalent app-internal server functions rather than these raw FastAPI endpoints. Report exports are generated from the successful current snapshot in the browser.
