# Codeverse Production Deployment Guide

## 1. Production Database (MongoDB Atlas)
Local `127.0.0.1:27017` is for development on this machine only. For cloud hosting:

1. Create a free **M0** cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) (Atlas clusters run as replica sets by default, which is required by Codeverse transactions).
2. Create a database user under **Security → Database Access** with `readWrite` permissions on the `codeverse` database.
3. Under **Security → Network Access**, allow your backend host's egress IPs (or `0.0.0.0/0` if your PaaS uses dynamic IPs, relying on strong DB credentials + TLS).
4. Set `MONGODB_URI` to your Atlas connection string targeting `/codeverse`:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/codeverse?retryWrites=true&w=majority
   ```
5. Seed the production Atlas database once from `backend/` (with Judge0 configured):
   ```bash
   cd backend
   npm run seed
   ```
   Verify all 10 islands and 87 validated missions at any time with:
   ```bash
   npm run seed:status
   ```

## 2. Code Compiler (Self-Hosted Judge0 CE)
See [deploy/judge0/README.md](./judge0/README.md) to deploy Judge0 CE v1.13.1 on a free Linux VM with `AUTHN_TOKEN` authentication, then set in your backend environment:

```env
JUDGE0_API_URL=https://judge0.yourdomain.com
JUDGE0_API_KEY=<your_AUTHN_TOKEN>
JUDGE0_RAPIDAPI_HOST=
```

Verify from `backend/`:
```bash
npm run judge:smoke
```

## 3. Backend Service (Render / Railway / Fly / VPS)
- Root directory: `backend`
- Build command: `npm ci`
- Start command: `npm start`
- Required environment variables:
  - `PORT` (provided by host, e.g. `5001` or `10000`)
  - `NODE_ENV=production`
  - `MONGODB_URI` (your Atlas URI)
  - `JWT_SECRET` (strong random 32+ byte secret)
  - `CLIENT_ORIGIN` (your deployed frontend origin, e.g. `https://codeverse.yourdomain.com`)
  - `JUDGE0_API_URL`, `JUDGE0_API_KEY`, `JUDGE0_RAPIDAPI_HOST` (empty for self-hosted)
- Health check path: `GET /api/health` → `{ "data": { "status": "ok", "service": "codeverse-api" } }`

## 4. Frontend App (Vercel / Netlify / Cloudflare Pages)
- Root directory: `frontend`
- Build command: `npm ci && npm run build`
- Output directory: `dist`
- Environment variable (when frontend & backend are on separate domains):
  - `VITE_API_URL=https://api.codeverse.yourdomain.com/api`
- Make sure SPA fallback rewrites (`/* -> /index.html`) are configured on your static host so direct navigation to `/login`, `/dashboard`, `/map`, and `/missions/:id` does not 404.
