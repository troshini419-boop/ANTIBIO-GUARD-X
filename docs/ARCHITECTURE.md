# Architecture

Two execution editions share the same visual modules and synthetic baseline.

```text
Lovable preview: React / TanStack Start → server functions → Lovable Cloud PostgreSQL
Local edition:  React / Vite / TanStack Router → nginx /api proxy → FastAPI → SQLAlchemy → SQLite
```

## Data flow
Pending culture → atomic result operation → susceptibility observations → aggregated antibiogram / ward / monthly views → query invalidation → before/after explanation → audit event.

The local edition lives in `frontend/` and `backend/`. The root `src/` is the Lovable Cloud preview edition. The source archive preserves both. SQLite is the default local engine; SQLAlchemy models can target PostgreSQL, but PostgreSQL local execution has not been tested. The monthly grouping expression uses ISO timestamp strings in both engines.

Public demo operations only accept synthetic culture fields and synthetic CSV identifiers. No authentication or real patient data is supported. Docker ports bind to localhost to keep the local demo off the public network.
