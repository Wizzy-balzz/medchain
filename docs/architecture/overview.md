# MedChain v2 — Architecture Overview

## Goal
Build a patient-centric record-management prototype that enforces authorization before medical data retrieval and keeps sensitive payloads off public ledgers.

## Logical components
1. **Web application** — role-specific patient, practitioner, and institution workflows.
2. **API** — identity, record metadata, consent, retrieval orchestration, and audit events.
3. **PostgreSQL** — transactional metadata, identities, consent state, and audit references.
4. **Encrypted object storage** — encrypted document payloads addressed by IPFS CID.
5. **Key-management boundary** — production KMS/HSM abstraction; local development uses disposable test keys only.
6. **AI retrieval service** — processes only content the requesting actor is authorized to access and returns source-linked results.
7. **Audit layer** — append-only/tamper-evident event commitments; no patient identifiers or clinical data on a public chain.

## Request path
Actor authentication → patient/context selection → policy and consent evaluation → metadata lookup → encrypted object retrieval → integrity verification → key-release authorization → decryption → optional AI processing → response with provenance → audit event.

Authorization must be checked server-side on every request. Frontend role checks are usability controls, not security controls.

## Storage boundary
IPFS stores encrypted bytes only. PostgreSQL stores CIDs and minimal metadata. CIDs are not secrets and must not be treated as encryption keys. IPFS pinning and independent backups are required for availability.

## Initial implementation strategy
Use a modular monolith for the API and separate the Python AI service only when its interface is ready. Add smart-card hardware, DICOM, FHIR adapters, and blockchain audit integration after the core record/consent flow is tested.
