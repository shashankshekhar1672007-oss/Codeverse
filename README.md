# Codeverse – Universe of Coding

An interactive 3D space-exploration game for mastering Data Structures & Algorithms. Travel across 10 interactive 3D planets, solve coding challenges in C, C++17, Python 3, or Java, decode logic puzzles, earn XP and coins, and unlock 10 tiers of space explorers and suit gear.

## Tech Stack
- **Frontend:** React 18, Vite, Tailwind CSS 3, Three.js, React Router 6, Axios, Monaco Editor, Motion, Lucide Icons.
- **Backend:** Node.js, Express, MongoDB Atlas (Mongoose), JWT, bcryptjs, Helmet, CORS, Express Rate Limit.
- **Code Execution:** Judge0 CE (server-side only via `backend/services/judge0Service.js`).

## Local Setup

```bash
cp backend/.env.example backend/.env
# Fill in MONGODB_URI (MongoDB Atlas or replica set), JWT_SECRET, and JUDGE0_* settings
npm run install:all

# Terminal 1 (Backend API)
npm run dev:backend

# Terminal 2 (Frontend Vite dev server)
npm run dev:frontend
```

- Health check: `GET http://localhost:5001/api/health` → `{ "data": { "status": "ok", "service": "codeverse-api" } }`
- Frontend URL: `http://localhost:5173`

## Seeding & Verification

```bash
cd backend
npm test              # Run backend unit tests
npm run judge:smoke   # Smoke-test Judge0 endpoint (C, C++, Java, Python)
npm run seed          # Validate & seed all 10 planets, 87 missions, shop & achievements
npm run seed:status   # Inspect current database collection & validation counts
```

## Production Deployment
See [deploy/README.md](./deploy/README.md) for MongoDB Atlas, backend hosting, frontend static hosting, and [deploy/judge0/README.md](./deploy/judge0/README.md) for self-hosting Judge0 CE on Linux.
