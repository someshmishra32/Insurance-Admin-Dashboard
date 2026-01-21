# InsureWise CMS (Strapi)

Strapi CMS for the InsureWise insurance platform.

This repo is the **content + reference data** backend that powers a separate Next.js frontend.

## What’s inside

- **Editorial content**: Blog posts
- **Reference data**: Insurance companies, insurance products
- **Leads**: User enquiries (operational / DPDP-sensitive)
- **Compliance support**: Forbidden words, compliance rules, disclaimer templates, IRDAI guidelines

## Requirements

- Node.js `>= 18`
- npm `>= 10`
- Database:
  - PostgreSQL (recommended) OR SQLite (quick local)
- Redis (optional but recommended)

## Quick start (local)

1) Install dependencies

```bash
npm install
```

2) Configure environment

- Copy `.env.example` to `.env` and update values

```bash
cp .env.example .env
```

3) Start Strapi

```bash
npm run develop
```

- Admin: `http://localhost:1337/admin`
- API: `http://localhost:1337/api`

## Running with Docker (Postgres + Redis + Strapi)

This repo includes `docker-compose.yml`.

```bash
docker compose up --build
```

- Strapi: `http://localhost:1337`

## Useful scripts

- **Develop**: `npm run develop`
- **Build**: `npm run build`
- **Start (prod)**: `npm start`
- **Import seed (JSON)**: `npm run seed`

## Environment variables

See `.env.example` for the full list.

Common variables:

- **Server**:
  - `HOST`, `PORT`, `NODE_ENV`
- **DB**:
  - `DATABASE_CLIENT`, `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_NAME`, `DATABASE_USERNAME`, `DATABASE_PASSWORD`, `DATABASE_SSL`
- **Security**:
  - `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`
- **Redis**:
  - `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASSWORD`
- **Uploads**:
  - `UPLOAD_PROVIDER` (`local` or `aws-s3`)

## Documentation

- **Integration guide (roles, permissions, REST usage, populate patterns)**:
  - `STRAPI_INTEGRATION_GUIDE.md`
- **Full configuration guide (DB/Redis/S3/SMTP/security)**:
  - `STRAPI_CONFIGURATION_GUIDE.md`
- **Quick configuration**:
  - `CONFIGURATION_QUICKSTART.md`
- **Seeding docs**:
  - `README_SEEDING.md`

## Security & compliance notes (high-level)

- **Public role must stay read-only** (`find` / `findOne`) for public content types.
- **Leads are DPDP-sensitive**:
  - keep admin-only
  - do not expose via public APIs
- Avoid “ranking” narratives in API output. (For example, `insurance-company.rating` is marked private in the schema.)

## License

Private / internal project.
