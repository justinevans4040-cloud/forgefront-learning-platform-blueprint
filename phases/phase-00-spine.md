# Phase 00 — ForgeFront Learning Suite Spine

**Status:** Locked (2026-08-10)  
**Repo rule:** Every phase is committed here and tagged as a GitHub Release before the next phase starts. Chat is not the archive.

## Decisions locked

| Decision | Choice |
|----------|--------|
| First subject app (deploy-ready template) | **Data Analytics** |
| Shared practice engine | **Terminal Forge 2.0** (greenfield rebuild) |
| Dual-build rule | Each Data Analytics module/feature ships with a **Terminal Forge capstone** (practice lab or scored test when appropriate) |
| Contract style | **Zod + committed JSON Schema** (both) |
| Phase archive | This repo under `phases/phase-NN-…` + Release tag |
| Python Pal | **Leave alone** except Android wrapper |
| AI & Machine Learning | After the Data Analytics template is proven (overrides blueprint “build first” order) |
| Terminal Forge visual system | **Red and black** (forge / obsidian / crimson) |
| SpeakEasy gold | **SpeakEasy only** — do not reuse as TF brand |

## Quality bar

Terminal Forge and Data Analytics must clear the SpeakEasy presence bar: original art that teaches, high-end options that are real, no stock decoration, no fake metrics. First TF session should feel like *where have you been all my life*.

Efficient means **clean rebuild and dual slices**, not a thinner product.

## Build spine

1. **Phase 01 — Learning Core contracts** — schemas, bilingual parity, progress model, entitlement adapter, deep-link / one-time launch token, evidence. Validatable in CI.
2. **Terminal Forge 2.0 greenfield** — high-end shell + scenario runner (Explain → Simulate → Sandbox default). Scenario IDs only; no raw shell in links.
3. **Dual slices with Data Analytics** — for each module: theory + checks in DA → TF capstone → signed evidence → progress states. Commit/tag each green slice.
4. **Template lock** after **two** green dual slices — then assembly-line SQL, AI/ML, etc.
5. Python Pal Android wrapper only, on its own track.

## Dual-slice definition of done (per feature)

- Data Analytics module content + UI for that feature
- Matching Terminal Forge scenario manifest (reviewed, versioned, allowlisted)
- One-time launch token redeem → lab run → validation → signed evidence callback
- Progress updates (`applied` / `validated` as appropriate)
- EN/ES parity for that slice’s user-facing strings and content fields
- Artifacts + notes committed under the active phase folder or app repos
- GitHub commit (and slice tag when the slice is a milestone)

## Visual tokens (Terminal Forge / shared lab)

| Token | Value | Use |
|-------|--------|-----|
| Obsidian | `#050505` | App background |
| Carbon | `#111217` | Panels / nav |
| Deep crimson | `#700B12` | Structural accent |
| Forge red | `#B5121B` | Primary action / brand |
| Signal red | `#E5222D` | Active / warning |
| Primary white | `#F7F7F4` | Titles / body |
| Secondary | `#D5D7DC` | Supporting text |

Subject apps may use distinct accent worlds later. The shared lab stays forge red/black.

## Explicit non-goals (this spine)

- Rewriting Python Pal curriculum or Windows packaging (except separate Android wrapper work)
- Full suite catalog before the template exists
- Stripe / multi-app commerce unification in Phase 01
- Live data-center control or high-blast-radius Operate mode

## Next

See `phases/phase-01-learning-core/README.md`.
