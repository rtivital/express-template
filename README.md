# Express template

A basic Express server template with TypeScript, ESM, Prisma 8, Oxlint, and Oxfmt. Use Node.js 24.11+ on the 24.x line or Node.js 26+.

## Getting started

1. Clone or download the repository or click "Use this template" button on GitHub.
2. Run `nvm use` – it will install the required Node.js version if it is not installed yet.
3. Install dependencies: `yarn`
4. Create `.env` file from `.env.example`: `cp .env.example .env`. Change the values if needed.
5. Start PostgreSQL 15+ and Redis. Create the database named in `DATABASE_URL`.
6. Generate the Prisma contract: `npm run prisma:generate`
7. Apply migrations to the new database: `yarn prisma db migrate`
8. Generate OpenAPI specification: `npm run openapi:export`
9. Run the server: `npm run dev`

## Database migrations

For an existing database with the template's Prisma 7 schema, run `npm run prisma:generate`
and then `yarn prisma db sign` once **before** `yarn prisma db migrate`. This verifies the
existing schema and records the Prisma 8 baseline without recreating the `users` table.

After editing `prisma/schema.prisma`, run `npm run prisma:generate`, then
`yarn prisma migration plan --name <name>`. Review the migration, apply it with
`yarn prisma db migrate`, and commit the migration and snapshot under `prisma/migrations`.

For `npm test`, use a separate PostgreSQL database and Redis instance as configured
in `.env.test`. The suite applies migrations and flushes Redis between tests.

## Build for production

1. Run `npm run build`
2. To start production application run `npm start`

## npm scripts

| Script                   | Description                                                                    |
| :----------------------- | :----------------------------------------------------------------------------- |
| `npm run dev`            | start the server in development mode                                           |
| `npm run build`          | build the server for production                                                |
| `npm start`              | start the server in production mode (it is required to build the server first) |
| `npm run prisma:generate` | emit the Prisma runtime contract and TypeScript types                         |
| `npm run prisma:seed`    | add example users to the database                                              |
| `npm run prisma:migrate:test` | apply migrations to the test database                                     |
| `npm run lint`           | run Oxlint                                                                     |
| `npm run knip`           | check for unused files, exports and dependencies                               |
| `npm run typecheck`      | run TypeScript type checking                                                   |
| `npm run format:test`    | check formatting with Oxfmt                                                    |
| `npm run format:write`   | format files with Oxfmt                                                        |
| `npm run openapi:validate` | validate the generated OpenAPI specification                                 |
| `npm run openapi:export` | export OpenAPI specification to openapi.json file                              |
| `npm test`               | run formatting, type checking, Oxlint, Knip and the Vitest suite               |

## Env variables

| Variable         | Description                                                                                                 |
| :--------------- | :---------------------------------------------------------------------------------------------------------- |
| `PORT`           | port to run the server on                                                                                   |
| `HOST`           | host to run the server on                                                                                   |
| `NODE_ENV`       | environment the server is running in, can be `development`, `production` or `test`, default is `production` |
| `CORS`           | CORS configuration, default is empty string. Example: `http://localhost:3000,http://localhost:3001`         |
| `LOG_LEVEL`      | log level, can be `fatal`, `error`, `warn`, `info` or `debug`, default is `error`                          |
| `DATABASE_URL`   | PostgreSQL connection string for Prisma                                                                     |
| `REDIS_URL`      | Redis connection string for session storage                                                                 |
| `SESSION_SECRET` | secret key for session encryption                                                                           |
| `MAX_PAGE_SIZE`  | maximum number of items per page for paginated endpoints, default is `100`                                  |

## License

MIT
