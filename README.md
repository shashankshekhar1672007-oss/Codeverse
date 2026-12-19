<div align="center">

# Codeverse — Universe of Coding

**An interactive 3D space-exploration game for mastering Data Structures & Algorithms.**

Code your way across **10 cosmic worlds**, clear **240 algorithmic missions** (`24` levels per sector) evaluated server-side in **C, C++17, Python 3, or Java**, solve **120 logic puzzles**, defeat timed **Boss Levels**, and upgrade **10 Space Explorers** with perk-granting gear.

[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-3D%20Star%20Map-000000?style=flat-square&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![MongoDB Atlas](https://img.shields.io/badge/MongoDB%20Atlas-Replica%20Set-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Judge0 CE](https://img.shields.io/badge/Sandbox-Judge0%20CE-f59e0b?style=flat-square)](https://ce.judge0.com/)

</div>

---

## Architecture Overview

```mermaid
flowchart LR
    U["Browser Client<br/>React 18 + Three.js + Monaco"] -->|HTTPS + JWT<br/>VITE_API_URL/api| API["Express API<br/>Rate Limit + Helmet + CORS"]
    API -->|Mongoose Transactions<br/>Progress, XP, Shop, Puzzles| DB[("MongoDB Atlas<br/>codeverse")]
    API -->|Queue maxConcurrent=3<br/>Base64 I/O| J0["Judge0 CE Sandbox<br/>C · C++17 · Python 3 · Java"]
    U -.->|Optional Offline Mode<br/>VITE_ENABLE_DEMO=true| DEMO["Local Demo Adapter<br/>AstraVega Browser State"]
```

- **Frontend (`frontend/`)**: Static React SPA bundled with Vite (`vendor-react`, `vendor-three`, `vendor-motion`, and selective `monaco-editor` ESM supporting strictly `C`, `C++17`, `Python 3`, and `Java`).
- **Backend (`backend/`)**: Stateless Express REST API enforcing sequential level unlocks, hidden test isolation, Judge0 execution queueing, `60s` catalog caching, and atomic MongoDB transactions for rewards.

---

## Key Features

- **3D Horizon & Interactive Star Map (`Three.js`)**: Spectral starfield canvas, dedicated **Horizon Prime** hero planet with drifting cloud layers and Cassini/Encke rings, interactive 10-planet carousel with a multi-part orbiting **Explorer Satellite**, off-screen/hidden WebGL auto-pause, keyboard arrow controls, and live completion telemetry.
- **240 Algorithmic Missions across 10 Worlds**: Built-in **Monaco Editor** workspace with adjustable font size (`12px`–`16px`), expandable editor pane, per-language draft persistence, **Submission History** snapshot restore, sample tests, custom `stdin` runs, progressive hints, **Algorithm Visualizer** (`Play / Pause / Step / Reset`), and editorials.
- **1–3 Star Ratings & Timed Boss Levels**: Every cleared mission awards `1–3` stars based on verified runtime and memory metrics. Level `24` of every world is a timed **Boss Level** featuring a 15-minute challenge countdown and an optional Practice Mode toggle.
- **Daily Coding Challenge & Streak Multipliers**: Deterministic UTC daily mission highlight across **Profile** and **Star Map** with live reset countdown, consecutive-day streaks, and `1x / 1.5x / 2x` bonus Star Credits and XP.
- **120 Logic Puzzles**: Solving every `2` coding missions unlocks an interactive logic challenge across `6` mechanics (*Logic Board*, *Order Builder*, *Cipher Decoder*, *Grid Path*, *Memory Lab*, and *Code Fix*) with persistent drafts and progressive hints.
- **10 Explorers, Gear Shop & Drone Perks**: `EXP-01` (`Astra Vega`) and `EXP-02` (`Orion Hale`) start unlocked, while `EXP-03`–`EXP-10` unlock progressively (`120`–`1500` Coins). Equip **Visor Frames**, **Orbital Backdrops**, and **Space Drones** (`+5%` to `+25%` Star Credit bonuses) via **Gear Shop** or **Profile → Gear Locker**.
- **Web Audio SFX & Badges**: Built-in Web Audio API synthesizer (`click`, `pass`, `error`, `coin`, `fanfare`) with mute and master volume sliders plus confirmed sign-out under **Profile → Settings & Account**, alongside **13 gameplay-earned badges**.
- **Offline Demo Mode (`AstraVega`)**: Test navigation, missions, daily challenges, drones, and explorer progression locally in the browser without backend credentials.

---

## Planetary Sectors & DSA Roadmap

Every world starts with **Level 1 unlocked** so players can jump into any topic right away and progress sequentially through Level `24`.

| Sector | Planet | DSA Topic | Missions | Boss Level | Sector Clear Reward |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `SEC-01` | **Indexia Prime** | Arrays | 24 | Level 24 | `+300 XP · +150 Coins` |
| `SEC-02` | **Lexis** | Strings | 24 | Level 24 | `+400 XP · +200 Coins` |
| `SEC-03` | **Nexa Chain** | Linked Lists | 24 | Level 24 | `+500 XP · +250 Coins` |
| `SEC-04` | **Chrono-Well** | Stacks & Queues | 24 | Level 24 | `+600 XP · +300 Coins` |
| `SEC-05` | **Aurelia Drift** | Sorting | 24 | Level 24 | `+700 XP · +350 Coins` |
| `SEC-06` | **Kryo-Apex** | Searching | 24 | Level 24 | `+800 XP · +400 Coins` |
| `SEC-07` | **Fractalis** | Recursion | 24 | Level 24 | `+900 XP · +450 Coins` |
| `SEC-08` | **Yggdra-Core** | Trees & BST | 24 | Level 24 | `+1000 XP · +500 Coins` |
| `SEC-09` | **Vortex Relay** | Graphs | 24 | Level 24 | `+1200 XP · +600 Coins` |
| `SEC-10` | **Chrono-Rift X** | Dynamic Programming | 24 | Level 24 | `+1500 XP · +750 Coins` |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite 5, Tailwind CSS 3, Three.js, React Router 6, Monaco Editor (`@monaco-editor/react`), Motion, Axios, Lucide Icons |
| **Backend** | Node.js 20+, Express 4, MongoDB Atlas (Mongoose 8 transactions), JWT, bcryptjs, Helmet, CORS, Express Rate Limit |
| **Sandbox** | Judge0 CE (server-to-server execution with bounded concurrency, retry/backoff, and base64 encoding) |

---

## Project Structure

```text
.
├── backend/
│   ├── config/          # Environment loader & MongoDB Atlas connection
│   ├── controllers/     # Express route controllers
│   ├── data/            # 240 missions (core + hard + mega), 120 puzzles, 25 gear items, 13 achievements
│   ├── middleware/      # JWT auth guard & error formatter
│   ├── models/          # Mongoose schemas (User, Island, Mission, Progress, ShopItem, PuzzleSession, etc.)
│   ├── routes/          # /api/* Express routers
│   ├── services/        # Judge0 CE client, evaluation engine, cryptographic validation, atomic rewards
│   ├── tests/           # Node native unit tests (183 tests)
│   ├── utils/           # seedAll, seedMegaMissions, judgeSmoke, mission validators
│   └── server.js        # Express startup & idempotent Shop/Achievement seeding
├── frontend/
│   ├── public/          # Optimized explorer portraits, backdrop/drone artwork, favicon, _redirects
│   ├── src/
│   │   ├── components/  # Navbar, Footer, GalaxyAtlas3D, Planet3D, CodeEditorWrapper, Gear Locker, Settings
│   │   ├── context/     # AuthContext & session state
│   │   ├── data/        # 10 planets, 10 explorer tiers, equipment overrides, badge definitions
│   │   ├── game/        # Rank calculations, language keys, progression helpers
│   │   ├── hooks/       # API data hooks & equipped gear state
│   │   ├── layouts/     # PublicLayout & MainLayout
│   │   ├── pages/       # /, /login, /register, /map, /islands/:id, /missions/:id, /puzzles, /avatar, /shop, /achievements, /profile
│   │   ├── services/    # Axios client (VITE_API_URL) & offline demoAdapter
│   │   ├── styles/      # Cosmic Horizon tokens & unified buttons (.btn-solar, .btn-airlock, .btn-danger)
│   │   └── three/       # Procedural planet shaders, clouds, rings & Explorer Satellite geometry
│   ├── vercel.json      # SPA fallback rewrite for Vercel
│   └── vite.config.js   # Manual Rollup chunks & /api dev proxy
├── deploy/              # Extended production deployment & Judge0 CE Docker guides
├── API_CONTRACT.md      # Full REST API specification
└── package.json         # Root monorepo scripts
```

---

## Local Development

### Prerequisites

- **Node.js 20+** (required for built-in `fetch`, `AbortSignal.timeout`, and `node --test`)
- **MongoDB Atlas** cluster (or a local MongoDB replica set—required for multi-document transactions)
- **Judge0 CE** instance (optional for Offline Demo Mode; required for live code execution)
- Local `g++`, `javac`/`java`, and `python3` (only needed if running `npm run seed:mega` to re-validate expansion missions)

### 1. Install Dependencies

```bash
npm run install:all
```

### 2. Configure Backend Environment

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:

```env
PORT=5001
NODE_ENV=development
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

> **Dev Proxy:** Vite forwards `/api` requests from `http://localhost:5173` to `http://127.0.0.1:5001` automatically (`VITE_API_PROXY` override supported in `frontend/vite.config.js`).

### 3. Seed & Verify the Database

```bash
cd backend
npm run seed          # Seeds all 10 planets, 240 validated missions, 25 gear entries & 13 badges
npm run seed:status   # Verifies Islands: 10/10 | Missions: 240/240 (240 validated)
```

### 4. Start Locally

Open two terminals from the repository root:

```bash
# Terminal 1 — Backend API (http://localhost:5001)
npm run dev:backend

# Terminal 2 — Frontend Vite Dev Server (http://localhost:5173)
npm run dev:frontend
```

---

## Production Deployment

Codeverse deploys cleanly as two independent services: **Frontend SPA (`frontend/`)** + **Backend API (`backend/`)**, backed by **MongoDB Atlas** and **Judge0 CE**.

### Step 1: Database — MongoDB Atlas

1. Provision an **M0** (or higher) cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) (runs as a replica set by default).
2. Create a database user with `readWrite` privileges on the `codeverse` database.
3. Under **Network Access**, allow your backend host's egress IP(s) (or `0.0.0.0/0` for dynamic PaaS IPs).
4. Seed the cluster once from `backend/` using your production `MONGODB_URI`:
   ```bash
   cd backend
   npm run seed
   npm run seed:status
   ```

### Step 2: Code Sandbox — Judge0 CE

Use a RapidAPI Judge0 CE endpoint or self-host Judge0 CE (`v1.13.1`) on a Linux VM with [deploy/judge0/README.md](./deploy/judge0/README.md). Test connectivity from `backend/`:

```bash
cd backend && npm run judge:smoke
```

### Step 3: Backend API — Render / Railway / Fly.io

- **Root Directory:** `backend`
- **Build Command:** `npm ci`
- **Start Command:** `npm start`
- **Health Check Path:** `GET /api/health` → `200 OK` (`{ "data": { "status": "ok", "service": "codeverse-api" } }`)

#### Required Backend Environment Variables

| Variable | Value / Example | Notes |
| :--- | :--- | :--- |
| `NODE_ENV` | `production` | Enables `trust proxy` for accurate IP rate limiting behind PaaS proxies |
| `PORT` | `5001` (or host-assigned) | Render injects `PORT` automatically |
| `MONGODB_URI` | `mongodb+srv://.../codeverse?retryWrites=true&w=majority` | Must include replica-set access for transactions |
| `JWT_SECRET` | 32+ character random string | Keep strictly secret on the server |
| `CLIENT_ORIGIN` | `https://your-app.vercel.app` | **Exact frontend origin with no trailing `/`**. Comma-separate multiple origins (e.g. local + prod) |
| `JUDGE0_API_URL` | `https://judge0.yourdomain.com` | Required for live code execution |
| `JUDGE0_API_KEY` | `<token>` | `X-Auth-Token` or RapidAPI key (if required by your Judge0 instance) |
| `JUDGE0_RAPIDAPI_HOST` | *(empty for self-hosted)* | Set only if using RapidAPI |
| `JUDGE0_LANGUAGE_C` | `50` | Validated against Judge0 `/languages` |
| `JUDGE0_LANGUAGE_CPP` | `54` | Validated against Judge0 `/languages` |
| `JUDGE0_LANGUAGE_JAVA` | `62` | Validated against Judge0 `/languages` |
| `JUDGE0_LANGUAGE_PYTHON` | `71` | Validated against Judge0 `/languages` |

### Step 4: Frontend SPA — Vercel / Netlify / Cloudflare Pages

- **Root Directory:** `frontend`
- **Build Command:** `npm ci && npm run build`
- **Output Directory:** `dist`
- **SPA Routing:** Configured automatically via [frontend/vercel.json](./frontend/vercel.json) (Vercel) and [frontend/public/_redirects](./frontend/public/_redirects) (Netlify / Cloudflare Pages).

#### Frontend Environment Variables

| Variable | Required | Value / Example | Notes |
| :--- | :---: | :--- | :--- |
| `VITE_API_URL` | Yes | `https://your-backend.onrender.com/api` | **Must include `/api` at the end** (`backend/app.js` mounts routes under `/api`) |
| `VITE_ENABLE_DEMO` | Opt | `true` | Optional — shows **Preview as AstraVega (Offline Demo)** on production `/login` & `/register` |

> **Important:** Vite inlines `VITE_*` variables at build time. After adding or editing any env variable on Vercel/Netlify, always trigger a **Redeploy**.

---

## Scripts & Verification

```bash
# Run all 183 backend unit tests
cd backend && npm test

# Inspect seeded Atlas collection & validation totals
cd backend && npm run seed:status

# Seed / re-validate only the 153 mega-expansion missions locally
cd backend && npm run seed:mega

# Smoke-test Judge0 CE runtimes (C, C++17, Java, Python 3 + verdicts)
cd backend && npm run judge:smoke

# Production frontend build check
cd frontend && npm run build
```

### Troubleshooting Deployments

| Symptom | Cause & Fix |
| :--- | :--- |
| Sign In / Register fails or receives HTML on Vercel | `VITE_API_URL` is unset or missing the `/api` suffix. Set `VITE_API_URL=https://<backend-host>/api` and **Redeploy** Vercel. |
| Browser reports CORS error against Render/Railway | Set `CLIENT_ORIGIN` on the backend to your exact Vercel URL (`https://your-app.vercel.app`, **no trailing `/`**). |
| First login/request hangs for ~30–50s on Render free tier | Free-tier Web Services spin down when idle; ping `https://<backend-host>/api/health` to confirm cold wake. |
| **Offline Demo** button is missing on Vercel | Production builds hide Demo Mode by default; set `VITE_ENABLE_DEMO=true` in Vercel and redeploy. |
| Code submission returns `Internal Judge Error` | Verify `JUDGE0_API_URL`, `JUDGE0_API_KEY`, and language IDs (`50/54/62/71`) with `cd backend && npm run judge:smoke`. |

---

## Additional Documentation

- **Full REST API Specification:** [API_CONTRACT.md](./API_CONTRACT.md)
- **Extended Production Guide:** [deploy/README.md](./deploy/README.md)
- **Self-Hosted Judge0 CE Guide:** [deploy/judge0/README.md](./deploy/judge0/README.md)
