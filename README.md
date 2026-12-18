# Codeverse — Universe of Coding

An interactive space-exploration game for mastering **Data Structures & Algorithms**. Pilot a deep-space explorer across **10 uncharted planetary sectors**, solve algorithmic missions in **C, C++17, Python 3, or Java** evaluated server-side through **Judge0 CE**, decode logic puzzles, earn **XP and Star Credits**, unlock **Sector Bonuses**, and upgrade **10 tiers of Space Explorers** with custom suit gear.

---

## Features

- **Star Map (`Three.js`)**: Interactive rotating starfield and 10 procedural planets with orbital rings, atmospheric rims, smooth camera focus, and sector progression.
- **87 Algorithmic Missions across 10 DSA Topics**: Live **Monaco Editor** code lab with sample runs, custom stdin testing, hidden server-side evaluation, hints/editorials, and story clues.
- **Server-Authoritative Judge0 Evaluation**: User code never runs on the Node.js host—all code runs inside isolated **Judge0 CE** containers (`C`, `C++17`, `Python 3`, `Java`), with hidden test suites excluded from API responses and atomic MongoDB reward transactions (`XP`, `Coins`, achievements, and `Sector Bonus` on clearing all missions of a planet).
- **60 Subspace Logic Puzzles**: Unlocks one interactive puzzle every 2 completed coding missions across 6 mechanics (*Detective Board*, *Artifact Arrangement*, *Cipher Decoder*, *Expedition Maze*, *Data Structure Workshop*, and *Code Restoration*) with persistent drafts and progressive hints.
- **10 Hierarchical Space Explorers & Gear Shop**: Unlock and customize portraits (`EXP-01` through `EXP-10`), purchase 22 cosmetic items across `frame` (visor frames), `background` (orbital backdrops), and `companion` (8 space drones), and earn 13 mission/puzzle badges and commendations.
- **Explorer Demo Mode**: Offline sandbox mode available right from the login screen to explore the UI without external credentials.

---

## Planetary Sectors

| Sector | Planet | DSA Topic |
| :--- | :--- | :--- |
| `SEC-01` | **Indexia Prime** | Arrays |
| `SEC-02` | **Lexis-9** | Strings |
| `SEC-03` | **Nexa Chain** | Linked Lists |
| `SEC-04` | **Chrono-Well** | Stacks & Queues |
| `SEC-05` | **Aurelia Drift** | Sorting |
| `SEC-06` | **Kryo-Apex** | Searching |
| `SEC-07` | **Fractalis** | Recursion |
| `SEC-08` | **Yggdra-Core** | Trees & BST |
| `SEC-09` | **Vortex Relay** | Graphs |
| `SEC-10` | **Chrono-Rift X** | Dynamic Programming |

---

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS 3, Three.js, React Router 6, Monaco Editor (`@monaco-editor/react`), Motion, Axios, Lucide Icons
- **Backend:** Node.js, Express, MongoDB Atlas (Mongoose transactions), JWT, bcryptjs, Helmet, CORS, Express Rate Limit
- **Code Execution Sandbox:** Judge0 CE (server-to-server integration only)

---

## Project Structure

```text
.
├── backend/
│   ├── config/          # Environment & MongoDB connection
│   ├── controllers/     # Express HTTP handlers
│   ├── data/            # 87 missions, 60 puzzles, 12 shop items, 13 achievements
│   ├── middleware/      # JWT auth & error handling
│   ├── models/          # Mongoose schemas (User, Island, Mission, Progress, etc.)
│   ├── routes/          # /api/* Express routers
│   ├── services/        # Business logic, Judge0 integration, atomic rewards
│   ├── tests/           # Node native unit test suite
│   └── utils/           # Seeders, Judge0 smoke test, mission validator
├── frontend/
│   ├── public/          # Explorer portraits, gear assets, SPA redirects
│   └── src/
│       ├── components/  # Navbar, 3D planets, Galaxy Atlas, Monaco wrapper, puzzles
│       ├── context/     # AuthContext & demo toggle
│       ├── data/        # 10 planets, 10 explorer tiers, equipment artwork
│       ├── game/        # Rank math, languages, progression helpers
│       ├── layouts/     # PublicLayout & MainLayout
│       ├── pages/       # Route views (/map, /dashboard, /missions/:id, /puzzles, etc.)
│       ├── services/    # Axios client, API modules & demoAdapter
│       ├── styles/      # Cosmic Horizon CSS design tokens & Tailwind rules
│       └── three/       # Procedural Three.js planet surface textures
├── deploy/              # Production hosting & self-hosted Judge0 CE guides
├── API_CONTRACT.md      # Full REST API specification
└── package.json         # Root helper scripts
```

---

## Getting Started

### Prerequisites

- **Node.js 20+** (required for built-in `fetch` and `node --test`)
- **MongoDB Atlas** cluster (or a local MongoDB replica set—transactions are used for progression and rewards)
- **Judge0 CE** instance (optional for exploring the UI/demo mode; required for live code execution and seeding reference validation)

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

> **Note:** In development, Vite proxies `/api` requests from `http://localhost:5173` directly to the backend (`http://127.0.0.1:5001`).

### 3. Seed the Database

```bash
cd backend
npm run seed          # Seeds planets, missions, shop items & achievements
npm run seed:status   # Verifies seeded document & validation counts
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

# Judge0 CE smoke test (C, C++17, Java, Python 3)
cd backend && npm run judge:smoke

# Production frontend build
cd frontend && npm run build
```

---

## API & Deployment

- **API Documentation:** See [API_CONTRACT.md](./API_CONTRACT.md) for all endpoints, request/response formats, and server validation guarantees.
- **Production Deployment:** See [deploy/README.md](./deploy/README.md) for hosting MongoDB Atlas, backend PaaS, static frontend SPA rewrites, and [deploy/judge0/README.md](./deploy/judge0/README.md) for self-hosting Judge0 CE on Linux.
