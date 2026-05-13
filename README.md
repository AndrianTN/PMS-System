# PMS System — Laboratory Work 3

Minimal real skeleton project for a Project Management System (PMS).
The purpose is to demonstrate SDLC, GitFlow branching strategy, CI/CD quality gates and deployment strategy.

## Modules
- `frontend/` — React/Vite web client.
- `backend/` — Node.js/Express REST API.
- `.github/workflows/ci.yml` — GitHub Actions CI pipeline.
- `docker-compose.yml` — local environment for frontend/backend.

## Local run
```bash
cd backend
npm install
npm start
```
Open: `http://localhost:3001/api/health`

```bash
cd frontend
npm install
npm run dev
```

## Docker run
```bash
docker compose up --build
```

## Main GitFlow branches
- `main` — stable production releases.
- `develop` — integration branch for upcoming release.
- `feature/*` — feature implementation.
- `release/*` — release stabilization.
- `hotfix/*` — urgent production fixes.
