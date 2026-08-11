# Phase 01 — Learning Core contracts

**Status:** Complete (contracts package + CI)  
**Exit condition:** Learning Core specification is written, schemas validate fixtures in CI, and Release tag `phase-01-learning-core` exists on GitHub.

## Purpose

The invisible platform every subject app and Terminal Forge 2.0 share — so dual-build slices never invent parallel formats.

## Deliverables

| Artifact | Location |
|----------|----------|
| Human specification | `SPEC.md` |
| Zod schemas (source of truth for our apps) | `contracts/src/` |
| Generated JSON Schema (public contract) | `contracts/json-schema/` (committed) |
| Valid + invalid fixtures | `contracts/fixtures/` |
| Generate / validate / parity scripts | `contracts/scripts/` |
| CI workflow | `.github/workflows/phase-01-contracts.yml` |
| Threat notes (app↔lab links only) | `THREAT-MODEL-NOTES.md` |

## Contract set (must ship)

1. **Curriculum** — packages, paths, lessons, concepts, assessments, lab mappings  
2. **Bilingual parity** — stable IDs; complete EN and ES trees; CI fails on missing required fields  
3. **Progress + migration** — viewed → understood → applied → validated → mastered; schema_version + non-destructive migrate  
4. **Entitlement adapter** — store/source verified; renderer cannot self-assert ownership  
5. **Deep-link / TF protocol** — one-time signed launch token (scenario ID + scopes + expiry + nonce); signed evidence callback; fail closed  

Root documents carry a schema id such as `forgefront.learning.core/v1`. Breaking changes require a new major schema version.

## Out of scope for Phase 01

- Building the Data Analytics UI  
- Building Terminal Forge sandbox runner  
- Microsoft Store packaging of either app  

Those begin immediately after contracts validate, as dual slices.

## Validation commands (target)

```bash
cd phases/phase-01-learning-core/contracts
npm ci
npm run generate   # Zod → JSON Schema, must be committed
npm run validate   # fixtures
npm run parity     # EN/ES structural parity on sample curriculum
```

## Related

- Spine: `../phase-00-spine.md`  
- Master blueprint: `../../artifacts/ForgeFront_Learning_Platform_Master_Blueprint_v1.0.docx`
