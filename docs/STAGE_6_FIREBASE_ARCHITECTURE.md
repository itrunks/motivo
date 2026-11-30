# Stage 6 — Firebase architecture (proposal only)

Status: not deployed. Project target motivo-car-research requires owner confirmation before any writes.

## Data boundaries
- Public catalogue: versioned approved snapshots only; no quarantined research, unknown fields remain null.
- Research data: repository or private restricted storage; never client-readable.
- Consent: browser-local preferences; no server sync by default.
- No user accounts, advertising SDKs or analytics until approved.

## Proposed Firestore layout
catalogueVersions/{version}/vehicles/{id}: immutable approved vehicle documents.
publicConfig/catalogue: active version pointer, schema version and publication timestamp.
Private import logs and research are not public collections.

## Access model
Default deny. Public read only for explicitly published snapshots; client writes denied. Import via dedicated least-privilege server identity, never browser credentials. App Check and rate limits evaluated before launch.

## Import and rollback
Validate schema, source rights, approved status, uniqueness and null semantics. Reject zero approved records for public activation. Dry-run first; write inactive version, verify counts and checksums, then atomically switch pointer after owner approval. Rollback switches pointer to previous validated version. Back up before activation.

## Gates
Emulator rules tests for anonymous reads, denied writes, denied private reads and inactive versions; import idempotency and rollback tests; billing and region approval; privacy/legal review; owner approval. No Firebase CLI commands or production writes in this stage.
