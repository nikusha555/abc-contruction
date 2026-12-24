# ABC Construction Company

Corporate website for ABC Construction Company.

The repository contains two independent npm projects:

| Directory   | Stack                                                      |
| ----------- | ---------------------------------------------------------- |
| `frontend/` | Angular 21 (standalone, SSR, zoneless), ngx-translate, Lucide |
| `backend/`  | NestJS 11 REST API, TypeORM, MySQL 8, JWT, Swagger         |
| `docs/`     | Project documentation                                      |

There is no monorepo tooling: install and run each project from its own directory.

## Requirements

- Node.js `^20.19.0 || ^22.12.0 || ^24.0.0` (developed on 22.14.0)
- npm 11
- MySQL 8 (for running the backend)

## Getting started

### Backend

```bash
cd backend
npm install
cp .env.example .env      # then fill in database credentials and JWT_SECRET
npm run start:dev         # http://localhost:3000/api
```

Swagger UI is available at `http://localhost:3000/api/docs` outside production.
Health check: `GET /api/health`.

### Frontend

```bash
cd frontend
npm install
npm start                 # http://localhost:4200
```

Production SSR build:

```bash
npm run build
npm run serve:ssr         # http://localhost:4000
```

## Scripts

| Purpose            | Frontend               | Backend                         |
| ------------------ | ---------------------- | ------------------------------- |
| Dev server         | `npm start`            | `npm run start:dev`             |
| Production build   | `npm run build`        | `npm run build`                 |
| Run production     | `npm run serve:ssr`    | `npm run start:prod`            |
| Lint               | `npm run lint`         | `npm run lint` / `lint:fix`     |
| Format             | `npm run format`       | `npm run format`                |
| Format check       | `npm run format:check` | `npm run format:check`          |
| Unit tests         | `npm test` / `test:ci` | `npm test`                      |
| E2E tests          | —                      | `npm run test:e2e`              |

### Database migrations (backend)

Schema changes are made **only** through migrations; TypeORM `synchronize` is disabled.

```bash
npm run migration:generate -- src/database/migrations/<MigrationName>
npm run migration:create -- src/database/migrations/<MigrationName>
npm run migration:run
npm run migration:revert
npm run migration:show
npm run seed              # idempotent: inserts the 6 services (ka/en/ru) and language settings if missing
```

Schema reference: [docs/database.md](docs/database.md).

## Configuration

- **Backend:** environment variables, documented in `backend/.env.example`. They are validated at startup
  (`src/config/env.validation.ts`). `JWT_SECRET` is mandatory when `NODE_ENV=production`.
- **Frontend:** `src/environments/environment.ts` (production) and `environment.development.ts`
  (used by `ng serve`).
- **SSR allowed hosts:** `frontend/angular.json` → `security.allowedHosts`. Add the production domain before deploying.
- Never commit `.env` files or real secrets.

## Backend architecture

Modular monolith:

```text
backend/src/
├── common/      # decorators, filters, guards, interceptors, pipes
├── config/      # typed config namespaces + env validation
├── database/    # TypeORM module, CLI data source, migrations
├── modules/     # auth, users, projects, services, news, contact, settings
├── app.module.ts
├── setup-app.ts # global prefix and validation pipe (shared with e2e tests)
└── main.ts
```
