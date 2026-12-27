# MedChain

Patient-centric medical record management with encrypted content-addressed storage, consent-enforced access, and AI-assisted clinical retrieval.

> **Development status:** foundation scaffold. This is a software prototype, not a certified clinical system. Use synthetic data only.

## Architecture

- `apps/web` — React + TypeScript patient, doctor, and institution interface.
- `services/api` — Node.js + Express API and application orchestration.
- `services/ai` — Python + FastAPI retrieval service (introduced in a later phase).
- `blockchain` — Solidity contracts for narrowly scoped, non-sensitive audit commitments (introduced after threat modelling).
- `database` — PostgreSQL migrations and seed data.
- `infrastructure` — Docker and operational configuration.
- `docs` — architecture, security, and implementation decisions.

## Prerequisites

- Node.js 22 LTS or newer
- npm 10+
- Docker Desktop with Docker Compose

## Getting started

1. Copy `.env.example` to `.env` and replace development-only values.
2. Run `npm install`.
3. Start infrastructure with `docker compose up -d`.
4. Run the API with `npm run dev:api`.
5. Run the web app with `npm run dev:web`.

The foundation scaffold is being implemented incrementally; not all modules are available until their phase is completed.

## Security principles

- Encrypt medical documents before external storage.
- Never put patient identifiers, medical content, or encryption keys on a public blockchain.
- Store key material in a dedicated KMS/HSM in production; never in source control or plaintext database columns.
- Enforce patient, practitioner, institution, purpose, scope, and expiry at the API boundary.
- Treat IPFS as content-addressed storage, not a persistence guarantee; pin and back up content.
- Use synthetic data for development and automated tests.

See [Architecture](docs/architecture/overview.md) and [Security](docs/security/security-model.md).
