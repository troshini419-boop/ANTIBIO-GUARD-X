<div align="center">

<h1>🧬 ANTIBIO-GUARD X 🧬</h1>

<p>▰▰▰▰▰▰▰▰▰▰ ✦ ▰▰▰▰▰▰▰▰▰▰</p>

<h3>Ward-level antibiotic resistance intelligence that shows its work</h3>

<p><i>Every signal, with the denominator behind it.</i></p>

<p>
  <kbd>&nbsp;Every culture tells a story&nbsp;</kbd>
  <kbd>&nbsp;Every ward leaves a signal&nbsp;</kbd>
  <kbd>&nbsp;Intelligence connects them&nbsp;</kbd>
</p>

<p>
  <kbd>&nbsp;React&nbsp;</kbd>
  <kbd>&nbsp;TypeScript&nbsp;</kbd>
  <kbd>&nbsp;Vite&nbsp;</kbd>
  <kbd>&nbsp;FastAPI&nbsp;</kbd>
  <kbd>&nbsp;Python 3.12+&nbsp;</kbd>
  <kbd>&nbsp;SQLite&nbsp;</kbd>
  <kbd>&nbsp;Docker&nbsp;</kbd>
  <kbd>&nbsp;Bun&nbsp;</kbd>
  <kbd>&nbsp;nginx&nbsp;</kbd>
</p>

<p>
  <kbd>&nbsp;100% synthetic data&nbsp;</kbd>
  <kbd>&nbsp;No paid AI API&nbsp;</kbd>
  <kbd>&nbsp;Research prototype&nbsp;</kbd>
  <kbd>&nbsp;MIT licensed&nbsp;</kbd>
</p>

<p>
  <a href="#features"><b>✨ Features</b></a> &nbsp;•&nbsp;
  <a href="#core-innovations"><b>💡 Innovations</b></a> &nbsp;•&nbsp;
  <a href="#architecture"><b>🧭 Architecture</b></a> &nbsp;•&nbsp;
  <a href="#engineering-trade-offs"><b>🔧 Trade-offs</b></a> &nbsp;•&nbsp;
  <a href="#quick-start"><b>🚀 Quick start</b></a> &nbsp;•&nbsp;
  <a href="#limitations-and-roadmap"><b>📌 Roadmap</b></a>
</p>

<p>▰▰▰▰▰▰▰▰▰▰ ✦ ▰▰▰▰▰▰▰▰▰▰</p>

<p>
  <b>① Register</b> ➜ <b>② Return</b> ➜ <b>③ Persist</b> ➜ <b>④ Recalculate</b> ➜ <b>⑤ Explain</b> ➜ <b>⑥ Audit</b>
  <br>
  <sub>The Culture Intelligence Loop: one returned culture updates the aggregate picture, and every step is auditable.</sub>
</p>

</div>

> [!IMPORTANT]
> **Research and demonstration only.** All records are synthetic. This is not a diagnostic, medical-device or prescribing system. **Never enter real patient information.**

<p align="center">▰▰▰▰▰▰▰▰▰▰ ✦ ▰▰▰▰▰▰▰▰▰▰</p>

## TL;DR

> *A percentage without its denominator is a rumor.*

| 🧩 The Problem | 💡 Our Solution | 🎯 Real-World Impact |
|---|---|---|
| Resistance surveillance is fragmented across wards, culture timelines and antibiograms. | One command centre that connects those views and exposes the denominator behind every signal. | One returned culture visibly updates ward-level intelligence, explained and auditable, using only synthetic data and no paid AI API. |

## Features

| Module | What it does |
|---|---|
| **Mission Control** | Derived totals, monthly resistance, Ward Pulse and Resistance Galaxy |
| **Ward Intelligence** | Comparative descriptors, organism panels and uncertainty |
| **Antibiogram Studio** | S/I/R evidence, susceptibility heatmap and CSV export |
| **Resistance Time Machine** | Monthly observations with Wilson intervals and sample warnings |
| **Culture Intelligence Loop** | Register, return, persist, recalculate, explain and audit |
| **Intelligence Radar** | Deterministic explanations and population-level antibiotic comparison |
| **Data & Imports** | Synthetic CSV validation, atomic import, history and reset |
| **Also included** | Simulation Chamber, Knowledge Centre and a manually guided Judge Presentation Mode |
| **Reporting** | JSON report and audit exports |

<p align="center">▰▰▰▰▰▰▰▰▰▰ ✦ ▰▰▰▰▰▰▰▰▰▰</p>

## Core innovations

| | Innovation | How it works |
|---|---|---|
| 📊 | **Denominator-first** | Every signal exposes its denominator. Monthly rates carry Wilson intervals and sample warnings. |
| 🔁 | **Culture Intelligence Loop** | One returned culture updates aggregate intelligence end to end, framed as *how the numbers moved*, never as a trend. |
| 🧠 | **Deterministic explanations** | Intelligence Radar explains results and compares antibiotics at population level. Identical data gives identical explanations, with no paid AI API. |
| 🧪 | **Demo-ready by design** | Deterministic baseline seed, validated atomic CSV imports with history, one-step reset and a guided Judge Presentation Mode. |

<p align="center">▰▰▰▰▰▰▰▰▰▰ ✦ ▰▰▰▰▰▰▰▰▰▰</p>

## Architecture

```mermaid
flowchart LR
    U(["Browser"]):::user

    subgraph FE["Frontend container · port 8080"]
        W["React + TypeScript + Vite<br/>Bun build · nginx runtime"]:::fe
    end

    subgraph BE["API container · port 8000"]
        A["FastAPI<br/>models · schemas · analytics · seeding"]:::be
    end

    D[("SQLite<br/>persistent surveillance-data volume")]:::db
    S["Deterministic baseline<br/>JSON + seed CSV"]:::seed

    U -->|"opens the app"| W
    W -->|"/api proxy"| A
    A <-->|"read / write"| D
    S -->|"seeds"| A

    classDef user fill:#0f172a,stroke:#94a3b8,color:#e2e8f0
    classDef fe fill:#0b2a4a,stroke:#22d3ee,color:#ffffff
    classDef be fill:#064e3b,stroke:#34d399,color:#ffffff
    classDef db fill:#78350f,stroke:#fbbf24,color:#ffffff
    classDef seed fill:#312e81,stroke:#a5b4fc,color:#ffffff
```

<details>
<summary><b>Repository structure</b></summary>

```text
antibio-guard-x/
├── frontend/             React / TypeScript / Vite web app
│   ├── src/              UI modules, routes, analytics, API client, tests
│   ├── public/           Favicon and robots
│   ├── Dockerfile        Bun build + nginx runtime
│   └── nginx.conf        SPA navigation and /api proxy
├── backend/
│   ├── app/              FastAPI, models, schemas, analytics, seeding
│   ├── tests/            API integration tests
│   └── requirements.txt
├── data/                 Deterministic baseline JSON and seed CSV
├── docs/                 Architecture, methodology, API, verification
├── screenshots/          Verified application screenshots
├── cloud-preview/        Hosted TanStack Start source and Cloud migrations
├── Dockerfile            FastAPI container
├── docker-compose.yml    Frontend, API, persistent SQLite volume
├── .env.example
├── LICENSE
└── README.md
```

</details>

<p align="center">▰▰▰▰▰▰▰▰▰▰ ✦ ▰▰▰▰▰▰▰▰▰▰</p>

## Engineering trade-offs

| Challenge | How we handled it | Trade-off |
|---|---|---|
| One returned culture can look like a trend. | Every metric exposes its denominator. Wilson intervals and sample warnings flag thin data, and explanations describe what changed without asserting a trend. | No claim of statistically confirmed outbreak detection. |
| Docker was unavailable where the project was authored. | The repo includes API integration tests, frontend tests, a production build and a no-Docker route. What was actually run is recorded in [`docs/VERIFICATION.md`](docs/VERIFICATION.md). | The Docker stack is unverified, and we say so openly. |

<p align="center">▰▰▰▰▰▰▰▰▰▰ ✦ ▰▰▰▰▰▰▰▰▰▰</p>

## Quick start

### Docker (recommended)

Install and start Docker Desktop. Get the project (clone the repository or download it), open a terminal inside `antibio-guard-x`, then run:

```sh
docker compose up --build
```

| Service | URL |
|---|---|
| Web app | http://localhost:8080 |
| API documentation | http://localhost:8000/docs |

No API keys or environment edits are required. SQLite persists in the `surveillance-data` volume. Reset any time from **Data & Imports** by typing `RESET SYNTHETIC DATA`.

> [!NOTE]
> Docker execution is unverified in the authoring environment because Docker is unavailable. See [`docs/VERIFICATION.md`](docs/VERIFICATION.md) for the tests actually run.

> [!TIP]
> Short on time? Open **Judge Presentation Mode** inside the app for a guided walkthrough.

<details>
<summary><b>Docker commands</b></summary>

```sh
docker compose down          # Stop, preserve the database
docker compose up --build    # Rebuild and restart
docker compose logs -f       # Follow logs
docker compose down -v       # Delete the volume (next startup reseeds)
```

</details>

<details>
<summary><b>Run without Docker</b> (Python 3.12+, Bun 1+, Node-compatible environment)</summary>

```sh
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r backend/requirements.txt
python -m uvicorn app.main:app --app-dir backend --port 8000
```

In a second terminal:

```sh
cd frontend
bun install --frozen-lockfile
bun run dev
```

Open **http://localhost:5173**. The Vite proxy connects `/api` to `localhost:8000`, and the API creates `antibio_guard.db` on first startup. `.env.example` documents optional configuration and contains no secrets.

</details>

<details>
<summary><b>Run the tests</b></summary>

```sh
# Backend (macOS/Linux)
PYTHONPATH=backend python -m pytest backend/tests -q

# Frontend
cd frontend
bun run test -- --maxWorkers=2
bun run build
```

On Windows PowerShell, run the backend tests with:

```powershell
$env:PYTHONPATH="backend"
python -m pytest backend/tests -q
```

</details>

<p align="center">▰▰▰▰▰▰▰▰▰▰ ✦ ▰▰▰▰▰▰▰▰▰▰</p>

## Documentation

| Guide | Contents |
|---|---|
| [Architecture](docs/ARCHITECTURE.md) | System design |
| [Methodology](docs/METHODOLOGY.md) | Scientific and statistical approach |
| [API](docs/API.md) | Backend endpoints |
| [Verification](docs/VERIFICATION.md) | Tests actually run |

Verified desktop and mobile captures live in [`screenshots/`](screenshots/). The interface uses navy, cyan and restrained scientific indicators rather than a movie-style sci-fi look.

## Limitations and roadmap

This prototype deliberately does **not** include patient records, clinical breakpoints, first-isolate deduplication, production access controls, device certification or statistically confirmed outbreak detection. For production use, it would require authentication, governance and clinical validation.

The items below are future work, **not shipped features**.

**Short-term (Week 1-4)**
- [ ] Verify the Docker stack end to end and record it in `docs/VERIFICATION.md`
- [ ] Authenticated research workspaces

**Long-term vision**
- [ ] Standards-based data ingestion
- [ ] Validated statistical comparisons
- [ ] Governed clinical validation

## License

Released under the [MIT License](LICENSE).

<div align="center">

<p>▰▰▰▰▰▰▰▰▰▰ ✦ ▰▰▰▰▰▰▰▰▰▰</p>

<p><b>Every culture tells a story. Every ward leaves a signal. Intelligence connects them.</b></p>

</div>
