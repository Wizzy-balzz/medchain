# MedChain Security Model

## Data classification
- **Highly sensitive:** medical documents, clinical observations, patient identifiers, authentication secrets, cryptographic keys.
- **Sensitive metadata:** record categories, timestamps, institution relationships, CIDs, access patterns.
- **Operational:** service health and non-identifying diagnostics.

## Required controls
- TLS for all non-local network traffic.
- Strong authentication and server-side authorization.
- Least privilege and institution/tenant isolation.
- Consent scope, purpose, validity window, and revocation enforcement.
- AES-256-GCM (or an equivalent reviewed AEAD) for document encryption.
- Per-document or appropriately scoped data-encryption keys wrapped by a KMS/HSM-managed key.
- No plaintext keys in source control, logs, or database records.
- Malware and file-type validation before document ingestion.
- Audit sensitive access without logging clinical payloads.
- Rate limiting, request validation, secure headers, and dependency scanning.
- Backup, restore, key recovery, and incident-response procedures.

## Prototype constraints
Use synthetic records only. Local development keys are disposable and are not suitable for production. Do not connect real patients or healthcare institutions until privacy, security, legal, and clinical governance reviews are complete.

## Important design caveats
- Public blockchain data is permanent and publicly observable; never publish patient data, identifiers, CIDs linked to patients, or secrets.
- IPFS does not guarantee persistence. Pinning, replication, and backups are required.
- Removing a CID or database row does not prove all IPFS copies are erased.
- Consent revocation blocks future authorized retrieval; it cannot retract data already lawfully downloaded by a recipient.
- AI output is informational support, must cite source records, and must not autonomously diagnose or prescribe.
