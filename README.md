# Backend

Fastify REST API with layered domain modules in `src/app/`: routes, handlers, services, repositories, and schemas. This server does not serve the frontend.

Install and run this repository independently:

```bash
npm install
npm start
```

The API defaults to http://localhost:4000, with Swagger at http://localhost:4000/documentation.

Local configuration lives in `.env.development.local` (the existing file was moved here). `.env.example` lists the supported settings. Without a local file, the server uses defaults. For production, use `npm run start:prod` with environment variables supplied by your host.

Endpoints:

- `GET /healthcheck`
- `POST /api/v1/leads`
- `GET /api/v1/leads`
- `POST /api/v1/estimator/calculate`
- `GET /api/v1/estimator/rates`
- `GET /api/v1/catalog/services`
- `POST /api/v1/contact`

Lead and contact repositories currently use in-memory storage: records reset on restart. This folder separation does not change their storage behavior.
