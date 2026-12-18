# ANTIBIO-GUARD X

**Every culture tells a story. Every ward leaves a signal. Intelligence connects them.**

A premium ward-level antibiotic resistance research prototype with a future-clinical command centre, explainable synthetic surveillance, and a working culture intelligence loop.

> Research and demonstration only. All records are synthetic. Not a diagnostic, medical-device or prescribing system. Never enter real patient information.

## Problem and solution
Resistance surveillance is often fragmented across wards, culture timelines and antibiograms. ANTIBIO-GUARD X connects those views and exposes the denominator behind every signal, showing how one returned culture updates aggregate intelligence without pretending it establishes a trend.

## Features
- Mission Control: derived totals, monthly resistance, Ward Pulse and Resistance Galaxy.
- Ward Intelligence: comparative descriptors, organism panels and uncertainty.
- Antibiogram Studio: S/I/R evidence, susceptibility heatmap, CSV export.
- Resistance Time Machine: monthly observations, Wilson intervals and sample warnings.
- Culture Intelligence Loop: register, return, persist, recalculate, explain and audit.
- Intelligence Radar: deterministic explanations and population-level antibiotic comparison.
- Data & Imports: synthetic CSV validation, atomic import, history and reset.
- Simulation Chamber, Knowledge Centre and manually guided Judge Presentation Mode.
- JSON report and audit exports. No paid AI API required.

## Repository structure
```text
antibio-guard-x/
├── frontend/           Independent React / TypeScript / Vite web app
│   ├── src/            UI modules, routes, analytics, API client, tests
│   ├── public/         Favicon and robots
│   ├── Dockerfile      Bun build + nginx runtime
│   └── nginx.conf      SPA navigation and /api proxy
├── backend/
│   ├── app/            FastAPI, models, schemas, analytics, seeding
│   ├── tests/          API integration tests
│   └── requirements.txt
├── data/               Deterministic baseline JSON and seed CSV
├── docs/               Architecture, methodology, API, verification
├── screenshots/        Actual verified application screenshots
├── cloud-preview/      Hosted TanStack Start source and Cloud migrations (ZIP edition)
├── Dockerfile          FastAPI container
├── docker-compose.yml  Frontend, API, persistent SQLite volume
├── .env.example
├── LICENSE
└── README.md
```
In the Lovable working project, hosted source is at root `src/` rather than `cloud-preview/`; the ZIP organizes it into `cloud-preview/`.

## Docker Desktop quick start
Install and start Docker Desktop. Extract the ZIP, open a terminal inside `antibio-guard-x`, then:
```sh
docker compose up --build
```
Open **http://localhost:8080**. API documentation: **http://localhost:8000/docs**.
No API keys or environment edits are required. SQLite persists in the `surveillance-data` volume.

```sh
docker compose down                   # stop, preserve database
docker compose up --build             # rebuild and restart
docker compose logs -f                # logs
docker compose down -v                # delete volume; next startup reseeds
```
You can also reset data from Data & Imports by typing `RESET SYNTHETIC DATA`.

Docker execution is unverified in the authoring environment because Docker is unavailable. See docs/VERIFICATION.md for tests actually run.

## Without Docker
Python 3.12+, Bun 1+, Node-compatible environment:
```sh
python -m venv .venv
# macOS/Linux: source .venv/bin/activate
# Windows: .venv\Scripts\activate
pip install -r backend/requirements.txt
python -m uvicorn app.main:app --app-dir backend --port 8000
```
In a second terminal:
```sh
cd frontend
bun install --frozen-lockfile
bun run dev
```
Open http://localhost:5173. The Vite proxy connects `/api` to localhost:8000. The API creates `antibio_guard.db` on first startup. `.env.example` documents optional configuration; it contains no secrets. For production use, the local demo requires authentication, governance and clinical validation not included here.

## Tests
```sh
PYTHONPATH=backend python -m pytest backend/tests -q
cd frontend
bun run test -- --maxWorkers=2
bun run build
```
On Windows use `$env:PYTHONPATH="backend"` in PowerShell before pytest.

## Architecture and science
See [Architecture](docs/ARCHITECTURE.md), [Methodology](docs/METHODOLOGY.md), [API](docs/API.md) and [Verification](docs/VERIFICATION.md).

## Screenshots
The ZIP includes actual desktop and mobile verification captures in screenshots/. The visuals use navy, cyan and restrained scientific indicators rather than a movie-style sci-fi interface.

## GitHub upload
Create an empty repository on GitHub, extract the archive, and upload the contents of `antibio-guard-x/` using GitHub's **Add file → Upload files**, or initialize a local repository and push with your Git client. Do not upload node_modules, .venv, database files or real secrets. The archive excludes dependencies, repository metadata and credentials.

## Limits and roadmap
No patient records, clinical breakpoints, first-isolate deduplication, production access controls, device certification or statistically confirmed outbreak detection. Future work: governed clinical validation, authenticated research workspaces, standards-based ingestion and validated statistical comparisons. These are future work, not claimed shipped features.

## Contributors
Product owner: T Roshini. Created with Lovable. MIT licensed.
