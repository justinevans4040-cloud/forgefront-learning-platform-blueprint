# Learning Core — Specification (draft skeleton)

**Schema family:** `forgefront.learning.core/v1`  
**Languages:** `en`, `es` (complete parity; ES is never a shortened mirror)

This document will be filled field-by-field as Zod schemas land. Skeleton matches the master blueprint entities and the dual-build spine.

## 1. Curriculum

- `CurriculumPackage` — `app_id`, `curriculum_version`, `language`, `checksum`, `release_notes`
- `LearningPath` — `path_id`, titles (per locale), `sequence`, `prerequisites`, `mastery_requirements`
- `Lesson` — `lesson_id`, `version`, objectives, theory blocks, diagrams, risks, checks, `lab_mapping`
- `Concept` — `concept_id`, terms, definition, prerequisites, related lessons, source records

Lesson completion never equals “opened.” Required: retrieval check, decision/simulation, best-practice gate; TF lab evidence when mapped.

## 2. Bilingual contract

- Stable IDs shared across languages  
- Separate complete content documents per locale  
- Parity validator fails the build when either language misses required fields  
- Human review required for technical terminology  

## 3. Progress model

| State | Meaning | Evidence |
|-------|---------|----------|
| viewed | Required sections opened | Section progress |
| understood | Core retrieval passed | Assessment result |
| applied | Simulation or decision done | Simulation result |
| validated | TF (or internal lab) checks passed | Signed lab evidence |
| mastered | Delayed review / transfer passed | Review + scenario |

Export/import and migration must be non-destructive and version-aware.

## 4. Entitlement adapter

- Inputs: product ids for subject app + Terminal Forge  
- Outputs: `license_state`, `last_verified`, `grace_state`, `source`  
- Renderer must not be trusted as source of ownership  

## 5. Terminal Forge bridge protocol

1. Subject app verifies eligibility + entitlement  
2. Bridge issues **one-time** signed token (nonce, iat, exp, audience, `scenario_id`, scopes) — **references, never commands**  
3. TF redeems token, loads allowlisted scenario manifest  
4. Lab runs; validation inside lab boundary  
5. TF returns signed `LabEvidence`  
6. Subject app stores progress and prompts reflection  

Fail closed on expired, mismatched, or replayed tokens.

## 6. Schema authority

- Zod in `contracts/src` is how ForgeFront apps type-check  
- JSON Schema in `contracts/json-schema` is the language-neutral public contract  
- Both are committed; CI fails if generated JSON Schema drifts from Zod  

## Changelog

- 2026-08-10 — Skeleton created under Phase 01 (spine locked).
- 2026-08-10 — Zod contracts + committed JSON Schema + fixtures + CI (`@forgefront/learning-core-contracts` v0.1.0). First Data Analytics dual-slice sample: `da-distributions-01` ↔ `da-dist-shape-lab-01`.
