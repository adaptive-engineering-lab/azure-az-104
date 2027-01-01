# Implementation Plan: Organize MCQs by Microsoft Learn Module

**Spec**: [`spec.md`](./spec.md) · **Branch**: `014-mcq-by-module` · **Reference app**: `/Users/november/Documents/azure-pl-300`

## Summary

Port PL-300's "MCQ-by-module" system to AZ-104. The mechanism is deliberately lightweight: a `tags text[]` column on `public.questions` plus a convention that `topic` holds the module **title**. Module identity is carried in tags (`module:`, `path:`, `primary-path:`, `order:`, `level:`, `domain`). The frontend reads `topic`/`domain`/`tags`, tallies per-module counts client-side, and renders a module picker grouped by learning path. The hard part is not the schema (a clean additive migration) but the **data remodel** of a live bank, and auditing every consumer of `topic` before rewriting it.

## Architecture decision: tags-as-convention vs. normalized module table

| | Tags-as-convention (PL-300) | Normalized `modules` table |
|---|---|---|
| Schema | 1 additive column + GIN index | New table + FK on questions + migration of rows |
| Integrity | By discipline; typo'd tag = phantom module (guarded by tooling) | Enforced by FK; impossible to reference a missing module |
| Parity with PL-300 | Exact | Divergent — more code to maintain against the sibling |
| Effort | Lower | Higher |

**Decision: follow PL-300 (tags-as-convention).** Rationale: keeps the two apps' data model identical so fixes/features port both ways, and the tooling validation (FR-012) recovers most of the integrity a FK would give. Revisit only if phantom modules become a recurring problem.

## Reference points in PL-300 (copy/adapt from)

- Migration: `azure-pl-300/supabase/migrations/0016_questions_tags.sql` — adds `tags` + GIN index + rewrites `seed_upsert_questions` to carry tags and compare all mutable columns.
- Tag conventions: `azure-pl-300/frontend/src/lib/questions/types.ts` (the `module:`/`path:`/`primary-path:` prefixes, `LEARNING_PATHS`, `primaryLearningPathId`).
- Module grouping UI: `azure-pl-300/frontend/src/lib/questions/useModules.ts` and `pages/QuizSelectPage.tsx`.
- Fetch-by-topic: `azure-pl-300/frontend/src/lib/questions/fetch.ts`.
- Do NOT copy `azure-pl-300/tools/import/md-quiz.ts` — it parses `## Section`/`## Answer Key` quiz files; AZ-104's bank is study notes (see Phase 2).

## Phase 0 — Prerequisite

- Land PR #24 (flashcard data-layer cleanup) first, or rebase this on it. Note: `tools/seed/lib/load-content.ts` already types `tags?: string[]`, and `frontend/src/lib/admin/schemas/mcq.schema.json` already allows a `tags` array — tags are partly anticipated, just never persisted.

## Phase 1 — Schema (low risk, additive)

New migration `supabase/migrations/0014_questions_tags.sql`, modeled on PL-300 `0016`:

```sql
alter table public.questions add column if not exists tags text[] not null default '{}';
create index if not exists questions_tags_idx on public.questions using gin (tags);
-- then: create or replace function seed_upsert_questions(...) carrying `tags`
--       in the input type, INSERT, and UPDATE, and changing the "unchanged"
--       short-circuit to compare all mutable columns, not just content_hash.
```

- Keep it idempotent (`if not exists`, `create or replace`) so it can be rehearsed on a branch and re-applied via `supabase db push` without drift — same discipline as `0013`.
- The RPC change (compare-all-columns) is essential: without it, a tags-only re-seed is classified "unchanged" and silently skipped.

## Phase 2 — Module registry + data remodel (the real work)

1. **Build the module registry.** Derive slug → `{title, paths[], primaryPath, order}` from `bank/knowledge/lp{N}-module{M}-*.md` filenames and their `**Microsoft Learn URL:**` (`…/training/modules/<slug>/`) and `**Learning Path:**` headers. ~6 paths / ~28 modules. Store it where both tooling and frontend can read it — propose a new `exams.config.json` at repo root (mirrors PL-300) + a frontend `LEARNING_PATHS` map.
2. **Map the 25 existing `topic` slugs → modules.** The 30 MCQs use slugs like `rbac`, `conditional-access`, `nsg`, `blob-tiers`. Produce a reviewed slug→module mapping (small enough to hand-check).
3. **Rewrite `supabase/seed/content/mcq.json`** (FR-005): for each item, keep `id`, set `topic` = module title, add `tags` (`module:<slug>`, `path:`, `primary-path:`, `order:<n>`, `level:<difficulty>`, `<domain>`, and `concept:<old-slug>` to preserve the original label). Do NOT regenerate IDs (FR-004) — PL-300 uses UUIDv5, AZ-104 uses sequential UUIDs; adopting v5 retroactively would mint new ids and, under upsert-only seeding, leave orphans.
4. **Update seed validation** (`tools/seed/lib/validate-content.ts`) and author tooling to require a registry-valid `module:` tag and a matching `topic` (FR-012).

## Phase 3 — Frontend

1. `frontend/src/lib/questions/types.ts`: add `tags?: string[]` to `BaseQuestion`; add `LEARNING_PATHS` + `primaryLearningPathId`/`primaryLearningPath` helpers (adapt PL-300 `types.ts`).
2. Add `frontend/src/lib/questions/useModules.ts` (adapt PL-300's): fetch `topic/domain/tags` for `type='mcq'`, tally per-`topic`, read `order:`, sort by study order, mark the first module of each path for headings.
3. `frontend/src/lib/questions/fetch.ts`: add `tags` to both `select(...)` lists (the `topic` eq-filter already exists).
4. Rewrite `frontend/src/pages/QuizSelectPage.tsx`: replace the 5-domain grid with a module picker grouped by path heading + "All modules"; live pool count by `topic`; navigate to `…/quiz/session?topic=<title>`. **Decide**: keep or drop the difficulty/length/timer controls (PL-300 dropped them for whole-module sessions) — recommend keeping length/timer, dropping domain.
5. `frontend/src/pages/QuizSessionPage.tsx` + `pick.ts`: switch the filter from `domain` to `topic`; verify selection logic still works.
6. Optional: per-module attempt/progress badges (PL-300 has `useQuizSummaries`); AZ-104 has `useDomainCounts`/dashboard but not per-module summaries.

## Phase 4 — Rollout (live DB discipline)

1. Create a Supabase branch of `qyawtdisjblkeiyeaitc`.
2. Apply `0014` + re-seed the rewritten `mcq.json` on the branch.
3. Verify on the branch: MCQ count = 30, product-id = 59, every MCQ `id` unchanged, every MCQ has a resolving `module:` tag, `user_progress` count unchanged (SC-003/004).
4. Merge the branch / apply to production only after the rehearsal is green (FR-011), then deploy the frontend.

## Risks & mitigations

- **`topic` rewrite orphans `topic`-keyed history** (FR-010): audit `frontend/src/lib/store/*`, `public.sessions`, `public.user_progress`, and the progress dashboard for any reliance on `topic` values *before* rewriting. If found, migrate those consumers in the same change. **This is the single biggest risk** and must be resolved before Phase 2 step 3 touches production.
- **ID regeneration breaks progress FKs**: mitigated by FR-004 (keep ids; rewrite in place).
- **Tags-only re-seed skipped**: mitigated by the Phase-1 RPC fix.
- **Phantom modules from typo'd tags**: mitigated by tooling validation (FR-012).
- **Live DB**: mitigated by the Supabase-branch rehearsal (Phase 4).

## Ordered task list

1. (Prereq) Merge/rebase on PR #24.
2. `0014_questions_tags.sql` — tags column + GIN index + tags-aware, compare-all-columns `seed_upsert_questions`.
3. Build the module registry (`exams.config.json` + frontend `LEARNING_PATHS`) from bank filenames/headers.
4. Produce and review the 25-slug → module mapping.
5. Rewrite `mcq.json` (keep ids; `topic`=title; add tags) + update seed/author validation.
6. Frontend: `types.ts`, `useModules.ts`, `fetch.ts`, `QuizSelectPage.tsx`, `QuizSessionPage.tsx`/`pick.ts`.
7. **Audit & fix every `topic` consumer** (do before any prod data change).
8. Rehearse end-to-end on a Supabase branch; verify SC-003/004; then apply to prod and deploy.

## Open decisions for the author

- Normalized `modules` table vs. tags-as-convention (recommended: tags, per above).
- Keep vs. drop difficulty/length/timer on the Quiz picker.
- Re-tag `product-id` by module now, or MCQ-only for v1 (spec P1 is MCQ-only).
- Where the module registry lives (`exams.config.json` at root, per PL-300, vs. a frontend-only constant).
