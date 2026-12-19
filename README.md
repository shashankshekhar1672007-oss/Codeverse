# Codeverse — Universe of Coding

An interactive space-exploration coding game for mastering **Data Structures & Algorithms**. Pilot a deep-space explorer across **10 planetary sectors**, solve algorithmic missions in **C, C++17, Python 3, or Java** evaluated server-side through **Judge0 CE**, decode logic puzzles, earn **XP and Star Credits**, unlock **Sector Bonuses**, and upgrade **10 tiers of Space Explorers** with custom gear.

---

## Key Features

- **Interactive Star Map (`Three.js`)**: Rotating starfield, 10 procedural planets with orbital rings, atmospheric glows, an orbiting Explorer Beacon tracking your active world, keyboard/arrow navigation, and live sector progress tracking.
- **240 Algorithmic Missions across 10 DSA Topics**: Built-in **Monaco Editor** code workspace with adjustable font size (`12px`–`16px`), expandable editor pane, per-language draft persistence (`C++17`, `Python 3`, `Java`, `C`), **Submission History** snapshot restore, sample execution, custom `stdin` testing, hidden server-side evaluation, hints, interactive **Algorithm Visualizer** (`Play / Pause / Step / Reset`), and editorials.
- **1–3 Star Ratings & Timed Boss Levels**: Every cleared mission awards 1–3 performance stars based on execution speed and memory (`Progress` tracking), and each planet's final level is a timed **Boss Level** with a 15-minute challenge countdown and optional Practice Mode toggle.
- **Daily Coding Challenge & Streak Multipliers**: Deterministic UTC daily mission rotation on **Profile** and **Star Map** with live countdown timer, consecutive-day streak tracking, and `1x / 1.5x / 2x` Star Credit / XP bonus rewards.
- **Server-Authoritative Judge0 Evaluation & Queueing**: User submissions run exclusively inside isolated **Judge0 CE** sandboxes guarded by a server-side concurrency queue (`maxConcurrent = 3`) and 60s backend catalog caching. Hidden test inputs/outputs are never exposed to the client, and completions credit XP, coins, achievements, puzzle milestones, and **Sector Bonuses** atomically via MongoDB transactions.
- **Level & Sector Progression**: Level 1 of every planet is unlocked from the start so players can pick any DSA topic right away; subsequent levels unlock sequentially upon verified completion, and clearing every mission on a planet grants a one-time **Sector Bonus**.
- **120 Logic Puzzles**: Every 2 solved coding missions unlock a bonus interactive puzzle across 6 challenge mechanics (*Logic Board*, *Order Builder*, *Cipher Decoder*, *Grid Path*, *Memory Lab*, and *Code Fix*) with saved drafts and progressive hints.
- **10 Hierarchical Space Explorers**: Explorers `EXP-01` (`Astra Vega`) and `EXP-02` (`Orion Hale`) are unlocked by default, while `EXP-03` through `EXP-10` (`Lyra Solis` up to `Aetherion Prime`) unlock progressively using earned Star Credits (`120`–`1500` Coins).
- **Gear Shop, Space Drone Perks & Profile Gear Locker**: Purchase **22 cosmetic items** across **Visor Frames** (7), **Orbital Backdrops** (7), and **Space Drones** (8) — equipped Space Drones grant active `+5%` to `+25%` Star Credit gameplay bonuses — with strict one-time purchase protection and live equip/remove from **Gear Shop** or **Profile → Gear Locker**.
- **Procedural Web Audio SFX & Badges**: Built-in Web Audio API synthesizer (`click`, `pass`, `error`, `coin`, `fanfare`) with audio mute/volume controls and confirmed account sign-out on **Profile → Settings & Account**, plus **13 badges** earned purely through gameplay milestones.
- **Offline Demo Mode**: Try the full explorer experience offline (`AstraVega`), including Daily Challenges, Star Ratings, Submission History, and Drone Perks, directly from the Sign In page without backend credentials.

---

## Planetary Sectors & DSA Roadmap

| Sector | Planet | DSA Topic | Missions |
| :--- | :--- | :--- | :--- |
| `SEC-01` | **Indexia Prime** | Arrays | 24 Levels |
| `SEC-02` | **Lexis-9** | Strings | 24 Levels |
| `SEC-03` | **Nexa Chain** | Linked Lists | 24 Levels |
| `SEC-04` | **Chrono-Well** | Stacks & Queues | 24 Levels |
| `SEC-05` | **Aurelia Drift** | Sorting | 24 Levels |
| `SEC-06` | **Kryo-Apex** | Searching | 24 Levels |
| `SEC-07` | **Fractalis** | Recursion | 24 Levels |
| `SEC-08` | **Yggdra-Core** | Trees & BST | 24 Levels |
| `SEC-09` | **Vortex Relay** | Graphs | 24 Levels |
| `SEC-10` | **Chrono-Rift X** | Dynamic Programming | 24 Levels |

---

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS 3, Three.js, React Router 6, Monaco Editor (`@monaco-editor/react` + `monaco-editor` local worker), Motion, Axios, Lucide Icons
- **Backend:** Node.js, Express, MongoDB Atlas (Mongoose transactions), JWT, bcryptjs, Helmet, CORS, Express Rate Limit
- **Code Execution Sandbox:** Judge0 CE (server-to-server integration with retry/backoff & base64 I/O)

---

## Project Structure

```text
.
├── backend/
│   ├── config/          # Environment & MongoDB connection
│   ├── controllers/     # Express HTTP handlers
│   ├── data/            # 240 missions, 120 puzzles, 25 inventory definitions, 13 achievements, 10 explorers
│   ├── middleware/      # JWT auth & error handling
│   ├── models/          # Mongoose schemas (User, Island, Mission, Progress, ShopItem, etc.)
│   ├── routes/          # /api/* Express routers
│   ├── services/        # Business logic, Judge0 CE integration, atomic rewards
│   ├── tests/           # Node native unit test suite
│   ├── utils/           # Seeders, Judge0 smoke test, mission & journey validators
│   └── validation/      # Per-sector reference validation reports
├── frontend/
│   ├── public/          # Explorer portraits, drone/backdrop artwork, SPA redirects
│   └── src/
│       ├── components/  # Navbar, Footer, Star Map & Planet renderers, Monaco wrapper, Gear Locker, Puzzles
│       ├── context/     # AuthContext & demo session state
│       ├── data/        # 10 planets, 10 explorer tiers, equipment artwork, badge metadata
│       ├── game/        # Rank math, language definitions, progression helpers
│       ├── hooks/       # Data fetching & equipment state hooks
│       ├── layouts/     # PublicLayout & MainLayout
│       ├── pages/       # Route views (/, /map, /islands/:id, /missions/:id, /puzzles, /avatar, /shop, /achievements, /profile)
│       ├── services/    # Axios client, API modules & offline demoAdapter
│       ├── styles/      # Cosmic Horizon CSS design tokens & Tailwind rules
│       └── three/       # Procedural Three.js planet surface textures & snapshots
├── deploy/              # Production hosting & self-hosted Judge0 CE guides
├── API_CONTRACT.md      # Full REST API specification
└── package.json         # Root helper scripts
```

---

## Getting Started

### Prerequisites

- **Node.js 20+** (required for built-in `fetch`, `AbortSignal.timeout`, and `node --test`)
- **MongoDB Atlas** cluster (or a local MongoDB replica set—transactions are used for progression and rewards)
- **Judge0 CE** instance (optional for Offline Demo Mode; required for live code execution and mission reference validation)

### 1. Install Dependencies

```bash
npm run install:all
```

### 2. Configure Backend Environment

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` with your credentials:

```env
PORT=5001
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/codeverse?retryWrites=true&w=majority
JWT_SECRET=<your-long-random-secret>
CLIENT_ORIGIN=http://localhost:5173

# Judge0 CE (server-side only)
JUDGE0_API_URL=https://your-judge0-endpoint
JUDGE0_API_KEY=
JUDGE0_RAPIDAPI_HOST=
JUDGE0_LANGUAGE_C=50
JUDGE0_LANGUAGE_CPP=54
JUDGE0_LANGUAGE_JAVA=62
JUDGE0_LANGUAGE_PYTHON=71
```

> **Note:** In development, Vite proxies `/api` requests from `http://localhost:5173` directly to `http://127.0.0.1:5001`.

### 3. Seed & Verify the Database

```bash
cd backend
npm run seed          # Seeds all 10 planets, 240 missions, 25 gear entries & 13 badges
npm run seed:status   # Verifies seeded document & reference-validation counts
```

### 4. Run Locally

Open two terminals from the project root:

```bash
# Terminal 1 — Backend API
npm run dev:backend

# Terminal 2 — Frontend Vite Server
npm run dev:frontend
```

- **App URL:** `http://localhost:5173`
- **API Health Check:** `GET http://localhost:5001/api/health` → `{ "data": { "status": "ok", "service": "codeverse-api" } }`

---

## Scripts & Testing

```bash
# Backend unit tests
cd backend && npm test

# Judge0 CE smoke test (C, C++17, Java, Python 3 + error verdicts)
cd backend && npm run judge:smoke

# Check seeded MongoDB totals
cd backend && npm run seed:status

# Production frontend build
cd frontend && npm run build
```

---

## API & Deployment

- **API Documentation:** See [API_CONTRACT.md](./API_CONTRACT.md) for all endpoints, request/response formats, and server validation guarantees.
- **Production Deployment:** See [deploy/README.md](./deploy/README.md) for hosting MongoDB Atlas, backend PaaS, static frontend SPA rewrites, and [deploy/judge0/README.md](./deploy/judge0/README.md) for self-hosting Judge0 CE on Linux.
