<div align="center">

<img alt="Codeverse Logo" src="frontend/public/favicon.svg" width="84" />

# Codeverse — Universe of Coding

**3D Space-Exploration Coding Game for Mastering Data Structures & Algorithms**

Code your way across **10 cosmic worlds**, clear **240 algorithmic missions** (`24` levels per sector) evaluated server-side in **C, C++17, Python 3, or Java** through **Judge0 CE**, solve **120 interactive logic puzzles**, beat timed **Boss Levels**, and upgrade **10 Space Explorers** with perk-granting gear.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://codeverse-three-psi.vercel.app/)
[![Backend API](https://img.shields.io/badge/API_Server-Render-46E3B7?style=for-the-badge&logo=render&logoColor=0f1124)](https://codeverse-xmx7.onrender.com/api/health)
[![GitHub Repo](https://img.shields.io/badge/Source_Code-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/shashankshekhar1672007-oss/Codeverse)
[![Last Commit](https://img.shields.io/github/last-commit/shashankshekhar1672007-oss/Codeverse?style=for-the-badge&color=f59e0b)](https://github.com/shashankshekhar1672007-oss/Codeverse/commits/main)

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=0f1124)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.187-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6.28-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Monaco Editor](https://img.shields.io/badge/Monaco_Editor-0.57-007ACC?style=flat-square&logo=visualstudiocode&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.21-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8.9-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Judge0 CE](https://img.shields.io/badge/Judge0_CE-Sandbox-f59e0b?style=flat-square)

[**Explore Live Site**](https://codeverse-three-psi.vercel.app/) · [**Star Map**](https://codeverse-three-psi.vercel.app/map) · [**Logic Puzzles**](https://codeverse-three-psi.vercel.app/puzzles) · [**API Contract**](./API_CONTRACT.md) · [**Report Issue**](https://github.com/shashankshekhar1672007-oss/Codeverse/issues)

</div>

---

## Quick Links

| Resource | URL |
| --- | --- |
| **Live Production App (Vercel)** | [codeverse-three-psi.vercel.app](https://codeverse-three-psi.vercel.app/) |
| **Backend API Health Check (Render)** | [codeverse-xmx7.onrender.com/api/health](https://codeverse-xmx7.onrender.com/api/health) |
| **GitHub Repository** | [github.com/shashankshekhar1672007-oss/Codeverse](https://github.com/shashankshekhar1672007-oss/Codeverse) |
| **REST API Contract** | [API_CONTRACT.md](./API_CONTRACT.md) |
| **Deployment & Judge0 Guides** | [deploy/README.md](./deploy/README.md) · [deploy/judge0/README.md](./deploy/judge0/README.md) |
| **Issues & Feedback** | [GitHub Issues](https://github.com/shashankshekhar1672007-oss/Codeverse/issues) |

---

## Features

- **Cosmic Horizon Design System**
  - Custom CSS variables and unified action buttons (`.btn-solar`, `.btn-airlock`, `.btn-danger`), *Barlow Condensed*, *Space Grotesk*, *Inter*, and *JetBrains Mono* typography, plus a custom orbital SVG favicon ([`favicon.svg`](frontend/public/favicon.svg)).
  - Multi-tier animated deep-space starfield canvas (`SpaceBackground`) with spectral diffraction flare stars, throttled redraws (`24fps` cap), and automatic pause when tabs are hidden.
  - Optimized public artwork (`2.24 MB` total across portraits, backdrops, drones, and hero scenes) with asynchronous/lazy image decoding.

- **3D Horizon & Interactive Star Map (`/`, `/map`)**
  - Full-viewport hero showcasing the **Horizon Prime** 3D planet with procedural swirling storm bands, drifting upper cloud shell, Cassini/Encke multi-gap rings, inclined moons, and layered cosmic nebula arcs.
  - Interactive 10-world 3D carousel (`GalaxyAtlas3D`) featuring a multi-part **Explorer Satellite** (gold Kapton bus, titanium collar, high-gain comms dish, dual solar arrays, and pulsing ion thruster) orbiting the focused world.
  - Supports drag-to-spin, mouse parallax, click-to-focus, keyboard arrow navigation, bottom sector jump bar, and automatic off-screen `IntersectionObserver` WebGL pause.

- **240 Algorithmic Missions & Selective Monaco IDE (`/islands/:islandId`, `/missions/:missionId`)**
  - `24` curated algorithmic problems per sector across all 10 DSA worlds—**Level 1** unlocked from the start on every planet, unlocking sequentially through the Level `24` **Boss Level**.
  - Built-in **Monaco Editor** workspace bundled selectively for `C`, `C++17`, `Python 3`, and `Java` (`ts`/`css`/`html`/`json` workers stripped for fast loading) with adjustable font size (`12px`–`16px`), expandable editor height, and per-language local draft persistence.
  - Run against visible sample tests, test custom `stdin`, restore code snapshots from **Submission History**, inspect **Algorithm Visualizer** step-by-step animations, unlock progressive hints, and read detailed editorials.

- **Star Ratings, Boss Timers & Daily Challenges**
  - Verified solutions earn `1–3` performance stars based on Judge0 execution speed and memory.
  - Level `24` of every sector launches a timed **15-minute Boss Level** challenge with an optional Practice Mode toggle.
  - Deterministic UTC **Daily Coding Challenge** across **Profile** and **Star Map** with live reset countdown, consecutive-day streak counter, and `1x / 1.5x / 2x` bonus Star Credits and XP.

- **120 Interactive Logic Puzzles (`/puzzles`)**
  - Every `2` solved coding missions unlock a bonus interactive puzzle across `6` mechanics: *Logic Board*, *Order Builder*, *Cipher Decoder*, *Grid Path*, *Memory Lab*, and *Code Fix*.
  - Persistent per-session drafts, progressive hints, and detailed explanations upon completion.

- **10 Space Explorers, Gear Shop & Profile Locker (`/avatar`, `/shop`, `/achievements`, `/profile`)**
  - `EXP-01` (`Astra Vega`) and `EXP-02` (`Orion Hale`) start unlocked; `EXP-03` through `EXP-10` (`Lyra Solis` up to `Aetherion Prime`) unlock using earned Star Credits (`120`–`1500` Coins).
  - **25 Gear Items**: Unlock and equip **Visor Frames**, **Orbital Backdrops**, **Mission Badges**, and **Space Drones** (`+5%` to `+25%` Star Credit mission bonuses) with one-time purchase protection and live preview/remove from **Gear Shop** or **Profile → Gear Locker**.
  - **13 Gameplay Badges** earned strictly by clearing missions, streaks, planets, and puzzles.
  - Built-in procedural Web Audio SFX (`click`, `pass`, `error`, `coin`, `fanfare`), mute & master volume slider, and confirmed sign-out under **Profile → Settings & Account**.

- **Server-Authoritative Backend & Offline Demo Mode**
  - Every live mission evaluation runs server-side through **Judge0 CE** behind a concurrency queue (`maxConcurrent = 3`), keeping hidden tests and editorial keys private and crediting XP, coins, unlocks, and **Sector Bonuses** atomically inside MongoDB transactions.
  - Offline Demo Mode (`AstraVega`) mirrors progression, Daily Challenges, star ratings, drone perks, and sample puzzle sessions directly in browser storage when `VITE_ENABLE_DEMO=true` (or locally in dev).

---

## Planetary Sectors & DSA Roadmap

| Sector | Planet | DSA Topic | Missions | Boss Level | Sector Bonus |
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

## Application Routes

| Route | View | Access | Purpose |
| --- | --- | --- | --- |
| `/` | Landing | Public | 3D Horizon Prime hero, Planetary Atlas preview, Flight Loop & Rank Tiers |
| `/login` | Sign In | Public | Account login & optional Offline Demo preview (`AstraVega`) |
| `/register` | Register | Public | Create explorer account |
| `/map` | Star Map | Protected | Interactive 10-planet 3D carousel with Explorer Satellite & mission drawer |
| `/islands/:islandId` | Sector Briefing | Protected | View all 24 sequential levels, difficulty, stars, and Boss Level |
| `/missions/:missionId` | Code Workspace | Protected | Monaco editor (`C`, `C++17`, `Python 3`, `Java`), Run/Submit, Visualizer & History |
| `/puzzles` | Logic Puzzles | Protected | 120 puzzles across 6 interactive puzzle mechanics |
| `/avatar` | Explorers | Protected | Unlock and equip `EXP-01`–`EXP-10` space explorers |
| `/shop` | Gear Shop | Protected | Purchase & equip Visor Frames, Orbital Backdrops, Badges & Space Drones |
| `/achievements` | Badges | Protected | Browse all 13 milestone badges |
| `/profile` | Profile | Protected | Explorer showcase, stats, Gear Locker, Settings (Audio) & Account (Sign Out) |
| `*` | Not Found | Public | 404 fallback page with quick navigation back to Star Map |

---

## Architecture

```mermaid
flowchart LR
  User["Browser Client"] --> Vercel["Vercel SPA (React 18 + Three.js + Monaco)"]
  Vercel -->|"HTTPS + JWT<br/>VITE_API_URL"| API["Render Express API (Node 20)"]
  API -->|"Mongoose Transactions<br/>Progress, XP, Shop, Puzzles"| DB[("MongoDB Atlas<br/>codeverse")]
  API -->|"Bounded Queue (max=3)<br/>Base64 I/O"| J0["Judge0 CE Sandbox<br/>C · C++17 · Python 3 · Java"]
  Vercel -.->|"Optional Offline Preview<br/>VITE_ENABLE_DEMO=true"| Demo["Local Demo Adapter"]
```

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18.3, Vite 5.4, Tailwind CSS 3.4, Three.js 0.187, React Router 6.28, Monaco Editor 0.57 (`@monaco-editor/react` 4.6), Motion 11.15, Axios 1.7, Lucide Icons |
| **Backend** | Node.js 20+, Express 4.21, MongoDB Atlas & Mongoose 8.9 (multi-document transactions), JWT (`jsonwebtoken`), `bcryptjs`, `helmet`, `cors`, `express-rate-limit` |
| **Code Sandbox** | Judge0 CE (server-to-server execution with retry/backoff, language verification & base64 I/O) |
| **Deployment** | Vercel (Frontend SPA + `vercel.json` rewrites), Render (Backend Web Service), MongoDB Atlas (Database), Judge0 CE |

---

## Project Structure

```text
Codeverse/
├── backend/                            # Node.js 20 + Express 4 REST API
│   ├── config/                         # Environment config & MongoDB Atlas connection
│   ├── controllers/                    # Auth, User, Island, Mission, Submission, Shop, Achievement, Daily, Puzzle handlers
│   ├── data/                           # 240 missions (core + hard + mega), 120 puzzles, 25 gear items, 13 achievements
│   ├── middleware/                     # JWT auth middleware & centralized error handler
│   ├── models/                         # User, Island, Mission, Progress, ShopItem, PuzzleSession, SubmissionHistory, Lease
│   ├── routes/                         # /api/* Express routers & /api/health
│   ├── services/                       # Judge0 CE client, evaluation engine, cryptographic validation, atomic rewards
│   ├── tests/                          # Node native unit test suite (183 tests)
│   ├── utils/                          # seedAll, seedMegaMissions, judgeSmoke, validators
│   ├── .env.example                    # Backend environment template
│   ├── package.json
│   └── server.js                       # Express entrypoint & Shop/Achievement initialization
│
├── frontend/                           # React 18 + Vite 5 client application
│   ├── public/                         # Favicon (favicon.svg), compressed avatars/drones/backdrops, _redirects
│   │   ├── _redirects                  # SPA fallback rule (Netlify / Cloudflare Pages)
│   │   ├── favicon.svg                 # Codeverse orbital icon SVG
│   │   └── assets/                     # Optimized explorer, backdrop, drone & scene artwork
│   ├── src/
│   │   ├── components/                 # Navbar, Footer, GalaxyAtlas3D, Planet3D, SpaceBackground, CodeEditorWrapper, Puzzles, Settings
│   │   ├── context/                    # AuthContext & Demo session bootstrap
│   │   ├── data/                       # 10 planets, 10 explorer tiers, equipment overrides, badge metadata
│   │   ├── game/                       # Rank calculations, language keys, progression helpers
│   │   ├── hooks/                      # Data fetching, daily challenge & equipped gear hooks
│   │   ├── layouts/                    # PublicLayout & MainLayout
│   │   ├── pages/                      # Landing, Login, Register, WorldMap, IslandDetails, Mission, Puzzles, Avatar, Shop, Achievements, Profile
│   │   ├── services/                   # Axios client (VITE_API_URL) & offline demoAdapter
│   │   ├── styles/                     # Cosmic Horizon tokens & unified buttons (.btn-solar, .btn-airlock, .btn-danger)
│   │   └── three/                      # Procedural planet textures, clouds, rings & Explorer Satellite mesh
│   ├── index.html                      # Metadata, SVG favicon link & Google Fonts
│   ├── package.json
│   ├── vercel.json                     # Vercel SPA rewrite rules
│   └── vite.config.js                  # Selective chunking & local /api proxy
│
├── deploy/                             # Production hosting & self-hosted Judge0 CE Docker guides
├── API_CONTRACT.md                     # Full REST API documentation
├── package.json                        # Root helper scripts
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js 20+** (required for built-in `fetch`, `AbortSignal.timeout`, and `node --test`)
- **Git**
- **MongoDB Atlas** cluster (or a local MongoDB replica set—required for multi-document transactions)
- **Judge0 CE** instance (optional for Offline Demo Mode; required for live code execution)
- Local `g++`, `javac`/`java`, and `python3` *(optional — only needed if running `npm run seed:mega` locally)*

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/shashankshekhar1672007-oss/Codeverse.git
cd Codeverse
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

> **Local Dev Proxy:** Vite automatically forwards `/api` requests from `http://localhost:5173` to `http://127.0.0.1:5001` (`VITE_API_PROXY` override supported in [`frontend/vite.config.js`](frontend/vite.config.js)).

### 3. Seed & Verify the Database

```bash
cd backend
npm run seed          # Seeds all 10 planets, 240 validated missions, 25 gear entries & 13 badges
npm run seed:status   # Verifies Islands: 10/10 | Missions: 240/240 (240 validated)
```

### 4. Run Locally

Open two terminals from the repository root:

```bash
# Terminal 1 — Backend API (http://localhost:5001)
npm run dev:backend

# Terminal 2 — Frontend Vite Server (http://localhost:5173)
npm run dev:frontend
```

| Script | Scope | Description |
| --- | --- | --- |
| `npm run install:all` | Root | Install dependencies in both `frontend` and `backend` |
| `npm run dev:backend` | Root | Start Express API with `node --watch` on port `5001` |
| `npm run dev:frontend` | Root | Start Vite dev server on port `5173` |
| `npm test` | `backend/` | Run all `183` Node native unit tests |
| `npm run seed` | `backend/` | Seed core, hard, and mega banks (`240` missions, `10` worlds) |
| `npm run seed:mega` | `backend/` | Validate & publish the `153` expansion missions across all 10 worlds |
| `npm run seed:status` | `backend/` | Print live Atlas document and reference-validation counts |
| `npm run judge:smoke` | `backend/` | Test `C`, `C++17`, `Java`, `Python 3` and error verdicts on Judge0 CE |
| `npm run build` | `frontend/` | Build production bundle into `frontend/dist/` |

---

## API Overview

Base URL (production): `https://codeverse-xmx7.onrender.com/api` · Full schema & payloads in [**API_CONTRACT.md**](./API_CONTRACT.md)

| Group | Endpoints | Purpose |
| --- | --- | --- |
| **Health** | `GET /api/health` | Service readiness & status |
| **Auth** | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` | Explorer registration, JWT sign-in & profile hydration |
| **Users & Gear** | `GET /api/users/profile`, `PUT /api/users/avatar`, `PUT /api/users/equipment`, `DELETE /api/users/equipment/:slot` | Profile telemetry, explorer selection & gear equipping |
| **Worlds & Missions** | `GET /api/islands`, `GET /api/islands/:id`, `GET /api/missions/:id`, `GET /api/missions/:id/editorial`, `GET /api/missions/:id/history` | Sector progression, unlocked levels, editorials & past submissions |
| **Code Execution** | `POST /api/submissions/run`, `POST /api/submissions/submit` | Sample/custom test execution & hidden authoritative grading |
| **Daily & Puzzles** | `GET /api/daily`, `GET /api/puzzles`, `POST /api/puzzles/:id/:action` | Daily challenge streak & 120 interactive logic puzzles |
| **Shop & Badges** | `GET /api/shop`, `POST /api/shop/purchase`, `GET /api/achievements` | Gear store purchases & milestone badge ledger |

---

## Deployment

### Frontend SPA (Vercel)

- **Live URL:** [https://codeverse-three-psi.vercel.app/](https://codeverse-three-psi.vercel.app/)
- **Root Directory:** `frontend`
- **Build Command:** `npm ci && npm run build`
- **Output Directory:** `dist`
- **SPA Routing:** Configured in [`frontend/vercel.json`](frontend/vercel.json) (`/(.*) -> /index.html`).

| Vercel Variable | Required | Value | Notes |
| --- | :---: | --- | --- |
| `VITE_API_URL` | Yes | `https://codeverse-xmx7.onrender.com/api` | **Must end with `/api`** (`backend/app.js` mounts routes under `/api`) |
| `VITE_ENABLE_DEMO` | Opt | `true` | Optional — shows **Preview as AstraVega (Offline Demo)** on `/login` & `/register` |

> **Important:** Vite inlines `VITE_*` variables at build time—trigger a **Redeploy** on Vercel after any environment variable change.

### Backend API (Render)

- **Service Health:** [https://codeverse-xmx7.onrender.com/api/health](https://codeverse-xmx7.onrender.com/api/health)
- **Root Directory:** `backend`
- **Build Command:** `npm ci`
- **Start Command:** `npm start`

| Render Variable | Value / Example | Notes |
| --- | --- | --- |
| `NODE_ENV` | `production` | Enables Express `trust proxy` for accurate IP rate limiting |
| `PORT` | `5001` | Render assigns `PORT` automatically |
| `MONGODB_URI` | `mongodb+srv://.../codeverse?retryWrites=true&w=majority` | MongoDB Atlas replica-set URI |
| `JWT_SECRET` | 32+ character random string | Keep strictly server-side |
| `CLIENT_ORIGIN` | `https://codeverse-three-psi.vercel.app` | Exact frontend origin (**no trailing `/`**; comma-separate multiple origins) |
| `JUDGE0_API_URL` | `https://judge0.yourdomain.com` | Configured Judge0 CE endpoint |
| `JUDGE0_API_KEY` | `<token>` | Judge0 `X-Auth-Token` or RapidAPI key (if used) |
| `JUDGE0_RAPIDAPI_HOST` | *(empty for self-hosted)* | Only required for RapidAPI Judge0 |
| `JUDGE0_LANGUAGE_C` / `CPP` / `JAVA` / `PYTHON` | `50` / `54` / `62` / `71` | Verified against Judge0 `/languages` |

### Troubleshooting

| Symptom | Fix |
| --- | --- |
| Sign In / Register receives HTML or `404` on Vercel | Ensure `VITE_API_URL` ends with `/api` (`https://codeverse-xmx7.onrender.com/api`) and **Redeploy** Vercel. |
| CORS blocked from Vercel browser tab | Set `CLIENT_ORIGIN` on Render to your exact Vercel URL with **no trailing `/`**. |
| First API request takes ~30–50s on Render | Render free tier wakes from idle spin-down; hit `/api/health` to wake the service. |
| Offline Demo button hidden on `/login` | Set `VITE_ENABLE_DEMO=true` in Vercel Environment Variables and redeploy. |

---

## Author

**Shashank Shekhar Singh**  
B.Tech in Computer Science & Engineering (2025–2029) · National Institute of Technology Patna

[![Portfolio](https://img.shields.io/badge/Portfolio-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://portfolio-omega-sepia-38.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-shashankshekhar1672007--oss-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/shashankshekhar1672007-oss)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-shashank--shekhar--singh--nitp-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/shashank-shekhar-singh-nitp/)
[![LeetCode](https://img.shields.io/badge/LeetCode-shashank__16707-FFA116?style=flat-square&logo=leetcode&logoColor=black)](https://leetcode.com/u/shashank_16707/)
[![Codeforces](https://img.shields.io/badge/Codeforces-baby__singh__07-1F8ACB?style=flat-square&logo=codeforces&logoColor=white)](https://codeforces.com/profile/baby_singh_07)
[![CodeChef](https://img.shields.io/badge/CodeChef-baby__singh__07-5B4638?style=flat-square&logo=codechef&logoColor=white)](https://www.codechef.com/users/baby_singh_07)
[![Email](https://img.shields.io/badge/Email-Contact-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:shashank.shekhar.1672007@gmail.com)

---

<div align="center">
  <sub>Built with React 18, Three.js, Monaco Editor, Express 4 & MongoDB Atlas · Deployed on Vercel & Render</sub>
</div>
