# Phase 01 — Threat model notes (app ↔ lab only)

Scope: Learning Core deep-link / Terminal Forge launch path. Not a full product threat model.

## Assets

- Learner progress and lab evidence on device  
- One-time launch tokens  
- Scenario catalog integrity  
- Entitlement verification results  

## Threats and controls

| Threat | Control |
|--------|---------|
| Arbitrary shell via URL / deep link / QR / clipboard | Forbidden; tokens carry scenario IDs + scopes only |
| Token replay | One-time nonce; redeem marks consumed; short expiry |
| Token forgery | Signed tokens; renderer never holds signing keys |
| Self-asserted entitlement in UI | Entitlement adapter verified outside renderer |
| Scenario tampering | Allowlisted, versioned manifests with checksum / review record |
| Evidence spoofing | Signed `LabEvidence`; subject app verifies signature + launch_id bind |
| Scope escalation | Token scopes ⊆ scenario `requested_scopes`; TF enforces |

## Trust zones (reminder)

Learning (local) → Practice (sandbox default) → Observation (read-only later) → Control (future, audited). Secrets never in renderer, curriculum JSON, or URLs.
