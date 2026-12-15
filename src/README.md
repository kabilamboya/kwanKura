# KwanKura

KwanKura is an elections management system scaffold for the Kenya 2027 General Election (August 2027). It provides a starting point for building a secure, auditable platform where administrators can create and manage elections, and voters can cast ballots. This repository contains a minimal backend + frontend skeleton, an initial database migration that seeds the 47 Kenyan counties and six elective positions, a sample "Kenya 2027 General Election — August 2027", and a CI workflow.

Quickstart (developer)

Requirements: Docker & Docker Compose (recommended) or Node.js 18+, PostgreSQL.

1. Clone the repo

   git clone https://github.com/kabilamboya/kwanKura.git
   cd KwanKura

2. Start services (development)

   cd infra
   docker-compose up --build

- A Postgres database will run on port 5432, a backend placeholder on 3000 and a frontend placeholder on 3001.

3. Run database migration (example)

- The SQL migration is in backend/src/db/migrations/001_initial_schema.sql. You can apply it with psql or a migration tool of your choice.

   psql "postgresql://postgres:postgres@localhost:5432/kwankura_dev" -f backend/src/db/migrations/001_initial_schema.sql

What's included

- README.md (this file)
- LICENSE (MIT)
- .gitignore
- backend/: Node + TypeScript Express skeleton and migrations (initial SQL seeds)
- frontend/: React + TypeScript placeholder (skeleton)
- infra/docker-compose.yml: development compose for postgres + backend + frontend
- .github/workflows/ci.yml: basic CI (install & lint)
- docs/SEED_DATA.md: describes seeded data

Next steps

- Review and run the SQL migration to create schema + seed counties/positions/sample election
- Implement backend API (auth, elections CRUD, voting flow)
- Implement frontend admin & voter flows
- Create issues for Sprints 0..3 (initial tasks are listed in docs/TODO.md)

If you'd like, I can now:
- Push more complete backend scaffolding (auth, migrations runner, Prisma/TypeORM),
- Create GitHub issues & milestones automatically, or
- Add a seed script that uses node to insert sample data.

Tell me which of the above you want next.