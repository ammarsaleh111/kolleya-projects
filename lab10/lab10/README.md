# CSE343 Web Development — Lab 10

Docker, Railway & GitHub Actions CI/CD  
**Student:** Ammar Ahmed Saleh (24p0212)

## Local Setup & Tests

```bash
cd lab10
npm install
npm test
```

## Run with Docker

```bash
docker build -t lab10-backend .
docker run -p 5000:5000 lab10-backend
```

> Note: `Dockerfile` uses `npm ci --omit=dev`, so run `npm install` once locally first to generate `package-lock.json` before building the Docker image.

## Run with Docker Compose (Backend + MongoDB 7)

```bash
docker compose up --build
```

## Environment Variables

Copy `.env.example` to `.env` for local non-Docker runs:

- `PORT` (default: `5000`)
- `MONGO_URI` (e.g., `mongodb://localhost:27017/lab10`)
- `CLIENT_URL` (e.g., `http://localhost:5173`)

## GitHub Actions CI Note

GitHub Actions only runs workflows located in the **repository root** `.github/workflows/`. When adding `lab10/` to `kolleya-projects`, copy `lab10/.github/workflows/ci.yml` to `kolleya-projects/.github/workflows/lab10-ci.yml`.
