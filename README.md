# Codeverse — Universe of Coding

An interactive space-exploration coding game for mastering **Data Structures & Algorithms**. Code your way across **10 cosmic worlds**, clear **240 algorithmic missions** (`24` levels per sector) in **C, C++17, Python 3, or Java** evaluated server-side through **Judge0 CE**, decode **120 interactive logic puzzles**, beat timed **Boss Levels**, and upgrade **10 tiers of Space Explorers** with custom gear.

---

## Key Features

- **3D Star Map & Hero Horizon (`Three.js`)**: Full-viewport animated starfield with spectral diffraction stars, dedicated `Horizon Prime` hero planet with drifting cloud layers and Cassini/Encke rings, interactive 10-world 3D carousel with a multi-part **Explorer Satellite** orbiting the focused world, keyboard/arrow navigation, and live sector progress tracking.
- **240 Algorithmic Missions across 10 DSA Topics**: Slim, fast **Monaco Editor** workspace bundled strictly for `C`, `C++17`, `Python 3`, and `Java` with adjustable font size (`12px`–`16px`), expandable editor pane, per-language draft persistence, **Submission History** snapshot restore, sample execution, custom `stdin` testing, hidden server-side evaluation, hints, interactive **Algorithm Visualizer** (`Play / Pause / Step / Reset`), and editorials.
- **1–3 Star Ratings & Timed Boss Levels**: Every cleared mission awards 1–3 performance stars based on execution speed and memory (`Progress` tracking), and Level `24` of every world is a timed **Boss Level** with a 15-minute challenge countdown and optional Practice Mode toggle.
- **Daily Coding Challenge & Streak Multipliers**: Deterministic UTC daily mission rotation on **Profile** and **Star Map** with live countdown timer, consecutive-day streak tracking, and `1x / 1.5x / 2x` Star Credit and XP bonus multipliers.
- **Server-Authoritative Judge0 Evaluation & Atomic Rewards**: User submissions run inside isolated **Judge0 CE** sandboxes guarded by a server-side concurrency queue (`maxConcurrent = 3`) and `60s` backend catalog caching. Hidden test inputs/outputs are never exposed to the client, and completions credit XP, coins, achievements, puzzle unlocks, and **Sector Bonuses** atomically via MongoDB transactions.
- **120 Logic Puzzles**: Every `2` solved coding missions unlock a bonus interactive puzzle across `6` challenge mechanics (*Logic Board*, *Order Builder*, *Cipher Decoder*, *Grid Path*, *Memory Lab*, and *Code Fix*) with saved drafts and progressive hints.
- **10 Hierarchical Space Explorers**: Explorers `EXP-01` (`Astra Vega`) and `EXP-02` (`Orion Hale`) are unlocked by default, while `EXP-03` through `EXP-10` (`Lyra Solis` up to `Aetherion Prime`) unlock progressively using earned Star Credits (`120`–`1500` Coins).
- **Gear Shop, Space Drone Perks & Gear Locker**: Purchase **25 cosmetic inventory entries** including **Visor Frames**, **Orbital Backdrops**, **Mission Badges**, and **Space Drones** (equipped drones grant `+5%` to `+25%` Star Credit gameplay bonuses), with one-time purchase protection and live equip/remove from **Gear Shop** or **Profile → Gear Locker**.
- **Web Audio SFX & Account Settings**: Built-in Web Audio synthesizer (`click`, `pass`, `error`, `coin`, `fanfare`) with mute/volume controls and confirmed account sign-out under **Profile → Settings & Account**, plus **13 gameplay-earned badges**.
- **Offline Demo Mode**: Try the full explorer experience offline (`AstraVega`), including Daily Challenges, Star Ratings, Submission History, Explorers, and Drone Perks, directly from `/login` without backend credentials.

---

## Planetary Sectors & DSA Roadmap

| Sector | Planet | DSA Topic | Missions | Boss Level |
| :--- | :--- | :--- | :--- | :--- |
| `SEC-01` | **Indexia Prime** | Arrays | 24 Levels | Level 24 |
| `SEC-02` | **Lexis** | Strings | 24 Levels | Level 24 |
| `SEC-03` | **Nexa Chain** | Linked Lists | 24 Levels | Level 24 |
| `SEC-04` | **Chrono-Well** | Stacks & Queues | 24 Levels | Level 24 |
| `SEC-05` | **Aurelia Drift** | Sorting | 24 Levels | Level 24 |
| `SEC-06` | **Kryo-Apex** | Searching | 24 Levels | Level 24 |
| `SEC-07` | **Fractalis** | Recursion | 24 Levels | Level 24 |
| `SEC-08` | **Yggdra-Core** | Trees & BST | 24 Levels | Level 24 |
| `SEC-09` | **Vortex Relay** | Graphs | 24 Levels | Level 24 |
| `SEC-10` | **Chrono-Rift X** | Dynamic Programming | 24 Levels | Level 24 |

---

## Tech Stack

- **Frontend:** React 18, Vite 5, Tailwind CSS 3, Three.js, React Router 6, Monaco Editor (`@monaco-editor/react` + selective `monaco-editor` ESM language workers), Motion, Axios, Lucide Icons
- **Backend:** Node.js 20+, Express 4, MongoDB Atlas (Mongoose 8 with multi-document transactions), JWT, bcryptjs, Helmet, CORS, Express Rate Limit
- **Code Execution Sandbox:** Judge0 CE (server-to-server integration with retry/backoff & base64 I/O)

---

## Project Structure

```text
.
├── backend/
│   ├── config/          # Environment & MongoDB connection
│   ├── controllers/     # Express HTTP handlers
│   ├── data/            # 240 missions (core + hard + mega), 120 puzzles, 25 gear entries, 13 achievements
│   ├── middleware/      # JWT auth & centralized error handling
│   ├── models/          # Mongoose schemas (User, Island, Mission, Progress, ShopItem, PuzzleSession, etc.)
│   ├── routes/          # /api/* Express routers
│   ├── services/        # Business logic, Judge0 CE integration, cryptographic validation, atomic rewards
│   ├── tests/           # Node native unit test suite (183 tests)
│   ├── utils/           # Seeders (seedAll, seedMegaMissions), judgeSmoke, validation utilities
│   └── server.js        # API entrypoint & startup Shop/Achievement/Index initialization
├── frontend/
│   ├── public/          # Compressed explorer portraits, backdrop/drone art, favicon, _redirects (Netlify/CF)
│   ├── src/
│   │   ├── components/  # Navbar, Footer, Star Map, Planet3D, Monaco wrapper, Gear Locker, Puzzles, Settings
│   │   ├── context/     # AuthContext & demo session state
│   │   ├── data/        # 10 planets, 10 explorer tiers, equipment artwork, badge metadata
│   │   ├── game/        # Rank math, language keys, progression helpers
│   │   ├── hooks/       # Data fetching & equipment state hooks
│   │   ├── layouts/     # PublicLayout & MainLayout
│   │   ├── pages/       # Views (/, /map, /islands/:id, /missions/:id, /puzzles, /avatar, /shop, /achievements, /profile)
│   │   ├── services/    # Axios client (VITE_API_URL aware) & offline demoAdapter
│   │   ├── styles/      # Cosmic Horizon CSS design tokens, unified buttons (.btn-solar, .btn-airlock, .btn-danger)
│   │   └── three/       # Procedural planet textures, clouds, cassini/encke rings & Explorer Satellite mesh
│   ├── vercel.json      # SPA fallback rewrite for Vercel deployments
│   └── vite.config.js   # Manual chunking & /api dev proxy
├── deploy/              # Production hosting & self-hosted Judge0 CE Docker guides
├── API_CONTRACT.md      # Full REST API specification
└── package.json         # Root helper scripts
```

---

## Local Development

### Prerequisites

- **Node.js 20+** (required for built-in `fetch`, `AbortSignal.timeout`, and `node --test`)
- **MongoDB Atlas** cluster (or a local MongoDB replica set—transactions are used for progression and rewards)
- **Judge0 CE** instance (optional for Offline Demo Mode; required for live code execution)
- Local `g++`, `javac`/`java`, and `python3` (only needed if re-running `npm run seed:mega` locally)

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

> **Note:** In development, Vite proxies `/api` requests from `http://localhost:5173` directly to `http://127.0.0.1:5001` (`VITE_API_PROXY` override supported in `frontend/vite.config.js`).

### 3. Seed & Verify the Database

```bash
cd backend
npm run seed          # Seeds all 10 planets, 240 validated missions, shop items & achievements
npm run seed:status   # Confirms Islands: 10/10 | Missions: 240/240 (240 validated)
```

### 4. Start Locally

Open two terminals from the repository root:

```bash
# Terminal 1 — Backend API (http://localhost:5001)
npm run dev:backend

# Terminal 2 — Frontend Vite Server (http://localhost:5173)
npm run dev:frontend
```

---

## Production Deployment

Codeverse separates cleanly into a **static frontend SPA** (`frontend/`) and a **stateless Express API** (`backend/`) backed by **MongoDB Atlas** and **Judge0 CE**.

### 1. Database — MongoDB Atlas

1. Create an **M0** (or higher) cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) (Atlas deploys as a replica set by default, required for atomic reward transactions).
2. Under **Database Access**, create a user with `readWrite` permissions on the `codeverse` database.
3. Under **Network Access**, allow your backend host's outbound IPs (or `0.0.0.0/0` for dynamic PaaS IPs with TLS + strong credentials).
4. Run `npm run seed` and verify `npm run seed:status` from `backend/` pointing `MONGODB_URI` to your production cluster.

### 2. Code Execution — Judge0 CE

Provision Judge0 CE (`v1.13.1`) via RapidAPI or self-host on a Linux VM following [deploy/judge0/README.md](./deploy/judge0/README.md). Verify language IDs and error verdicts before going live:

```bash
cd backend && npm run judge:smoke
```

### 3. Backend API — Render / Railway / Fly.io / VPS

- **Root Directory:** `backend`
- **Build Command:** `npm ci`
- **Start Command:** `npm start`
- **Health Check Path:** `GET /api/health` → `200 OK` (`{ "data": { "status": "ok", "service": "codeverse-api" } }`)

#### Backend Environment Variables

| Variable | Required | Description |
| :--- | :---: | :--- |
| `PORT` | Yes | HTTP port assigned by host (defaults to `5001` locally) |
| `NODE_ENV` | Yes | Set to `production` (enables `trust proxy` for accurate rate limiting behind reverse proxies) |
| `MONGODB_URI` | Yes | MongoDB Atlas replica-set connection string targeting `/codeverse` |
| `JWT_SECRET` | Yes | Long random signing secret (minimum 32+ characters) |
| `CLIENT_ORIGIN` | Yes | Allowed frontend origin(s), e.g. `https://codeverse.example.com` (comma-separated supported for preview + prod domains) |
| `JUDGE0_API_URL` | Yes* | Base URL of your Judge0 CE instance (*required for live code runs/submissions) |
| `JUDGE0_API_KEY` | Opt | Judge0 `X-Auth-Token` or RapidAPI key |
| `JUDGE0_RAPIDAPI_HOST` | Opt | Set only when routing through RapidAPI (leave empty for self-hosted Judge0 CE) |
| `JUDGE0_LANGUAGE_C` | Opt | Judge0 language ID for C (default `50`) |
| `JUDGE0_LANGUAGE_CPP` | Opt | Judge0 language ID for C++17 (default `54`) |
| `JUDGE0_LANGUAGE_JAVA` | Opt | Judge0 language ID for Java (default `62`) |
| `JUDGE0_LANGUAGE_PYTHON` | Opt | Judge0 language ID for Python 3 (default `71`) |

### 4. Frontend App — Vercel / Netlify / Cloudflare Pages

- **Root Directory:** `frontend`
- **Build Command:** `npm ci && npm run build`
- **Output Directory:** `dist`
- **SPA Routing:** Included out of the box via [frontend/vercel.json](./frontend/vercel.json) (Vercel) and [frontend/public/_redirects](./frontend/public/_redirects) (Netlify / Cloudflare Pages).

#### Frontend Environment Variables

| Variable | Required | Description |
| :--- | :---: | :--- |
| `VITE_API_URL` | Yes | Deployed backend API base URL including `/api` (e.g. `https://api.codeverse.example.com/api`). Defaults to `/api` when same-origin or proxied. |

---

## Verification Checklist & Scripts

Run these checks before every deployment:

```bash
# 1. Backend unit test suite (183 tests)
cd backend && npm test

# 2. Database seed integrity & mission reference validation status
cd backend && npm run seed:status

# 3. Judge0 CE runtime & verdict smoke test
cd backend && npm run judge:smoke

# 4. Production frontend bundle check (dist/)
cd frontend && npm run build
```

Post-deploy smoke checks:
1. `GET https://<your-api-domain>/api/health` returns `200 OK`.
2. Direct browser navigation to `/`, `/login`, `/map`, and `/profile` resolves cleanly (SPA rewrite check).
3. Submitting a sample solution on `SEC-01` Level 1 executes via Judge0 CE and awards XP, Star Credits, stars, and mission progress.

---

## Security & Architecture Notes

- Never commit `backend/.env` or expose `JWT_SECRET`, `MONGODB_URI`, or `JUDGE0_API_KEY` in client code.
- `frontend/src/services/api.js` reads only `VITE_API_URL`; Judge0 credentials stay strictly server-side.
- API endpoints under `/api` are protected with `helmet`, strict `CORS` (`CLIENT_ORIGIN`), `100kb` JSON body limits, and `120 req/min` IP rate limiting.

---

## Additional Documentation

- **REST API Specification:** [API_CONTRACT.md](./API_CONTRACT.md)
- **Extended Deployment Notes:** [deploy/README.md](./deploy/README.md)
- **Self-Hosted Judge0 CE Setup:** [deploy/judge0/README.md](./deploy/judge0/README.md)
