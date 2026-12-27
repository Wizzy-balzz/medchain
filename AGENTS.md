# MedChain repository guidance

## Project layout
- `apps/web`: React + TypeScript frontend.
- `services/api`: Node.js + Express application API.
- `services/ai`: Python + FastAPI AI retrieval service.
- `blockchain`: Solidity contracts and tests.
- `database`: PostgreSQL migrations and seeds.
- `infrastructure`: Docker, deployment, and monitoring.
- `docs`: architecture, threat models, and engineering decisions.

## Engineering rules
- Use synthetic patient data only in development and tests.
- Enforce authentication, authorization, and consent on the server for every protected operation.
- Encrypt medical payloads before external storage; never store plaintext keys in source control or the database.
- Never publish patient identifiers, clinical content, or patient-linked CIDs on public chains.
- Treat AI outputs as source-grounded informational summaries, not diagnoses or prescriptions.
- Add unit and integration tests for each security-sensitive feature.
- Update architecture and security documentation when changing trust boundaries.
- Keep modules small and use TypeScript strict mode.
