# Plantilla de Docker Compose Sugerida
- **Frontend (Next.js):** Puerto 3000, depende de `backend`.
- **Backend (NestJS):** Puerto 3001, depende de `db`.
- **PostgreSQL:** Puerto 5432, usar imagen `postgres:15-alpine`.
- **Variables de Entorno Clave:** `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `DATABASE_URL`.