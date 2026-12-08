# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Architecture

Turborepo (npm workspaces: `apps/*`, `packages/*`) implementing an Apollo Federation v2 supergraph:

- `apps/users-service` (:4001), `apps/posts-service` (:4002), `apps/comments-service` (:4003): NestJS code-first GraphQL subgraphs, each with its own Prisma schema and its own Postgres database (`users_db`, `posts_db`, `comments_db`). Posts resolve a federated `author` from users; comments link to posts. Each service uses DataLoader to avoid N+1.
- Apollo Router (:4000) composes them. Locally it runs via `rover dev` (not part of turbo); in prod the router image is built from `router/` and subgraphs are reached via Cloud Map DNS (`*.turbo-graphql.local`, see `supergraph.prod.yaml`). `supergraph.graphql` is a composed artifact.
- `apps/users` and `apps/blogs`: Next.js 16 / React 19 frontends using Apollo Client; dev ports are assigned by turbo (`turbo get-mfe-port`). Shared UI lives in `packages/ui`.
- `packages/graphql-types`: codegen from the composed supergraph. It needs a composed `dist/schema/supergraph.graphql` first (run `rover supergraph compose` with the subgraphs up), then `npm run codegen -w @repo/graphql-types`.
- `infra/`: Terraform for AWS (modules: networking, rds, ecr, ecs, alb, iam). GitHub Actions (`.github/workflows/build-push.yml`, `deploy.yml`) build service images to ECR and redeploy ECS. Service containers run `prisma migrate deploy` and the seed on start (`entrypoint.sh`); `scripts/run-migrations.sh` runs migrate tasks on ECS.

Prisma 7 with `@prisma/adapter-pg`: each service builds its own `pg` Pool in `src/prisma.service.ts`. SSL is on (`rejectUnauthorized: false`) unless `DATABASE_SSL=false`, which local `.env` files need for the Docker Postgres.

## Commands

```bash
npm install
docker compose up postgres                 # local DB; docker/init-db.sql creates the 3 databases (postgres/postgres)
docker compose up --build                  # or the full stack in Docker (router still run via rover)

# per service, first time: cp .env.example .env, then
cd apps/<service> && npx prisma migrate dev --name init && npm run prisma:seed

npm run start-services                     # turbo dev for the 3 subgraphs
rover dev --supergraph-config supergraph.yaml --supergraph-port 4000

npm run build | lint | check-types         # all via turbo
npx turbo build --filter=users-service     # single package
npx turbo run prisma:generate              # regenerate Prisma clients
npm run prisma-studio:users                # also :posts (5556), :comments (5557)
```

There is no test runner configured. Lint runs with `--max-warnings 0`.

## Infra notes

- Terraform state is in an S3 backend (bucket passed at init: `terraform init -backend-config="bucket=turbo-graphql-tfstate-<account-id>"`). Requires Terraform >= 1.10. The DB master password comes from `TF_VAR_db_master_password`.
- AWS provider `~> 5.0` does not read `aws login` session credentials. Export them first: `eval "$(aws configure export-credentials --profile turbo-graphql --format env)"`.
- Region is inconsistent and worth checking before applying: the backend and the `turbo-graphql` profile use `ap-southeast-2`, while `variables.tf`, the workflows, `scripts/run-migrations.sh` and the README say `ap-south-1`.
- `infra/tfplan`, `terraform.tfvars` and `.tfstate*.backup` can contain secrets (including the DB password). Do not commit them, and do not overwrite the tracked `tfplan` when planning.
