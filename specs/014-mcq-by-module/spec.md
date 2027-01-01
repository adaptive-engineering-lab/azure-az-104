# Feature Specification: Organize MCQs by Microsoft Learn Module

**Feature Branch**: `014-mcq-by-module`
**Created**: 2027-01-01
**Status**: Draft
**Input**: Borrow the PL-300 study app's "MCQs grouped by Learn module" system and apply it to AZ-104. Reference implementation: `/Users/november/Documents/azure-pl-300`. Companion: [`plan.md`](./plan.md).

## Context

Today AZ-104 presents the Quiz mode as a **domain** picker: the five exam domains (`identity-governance`, `storage`, `compute`, `networking`, `monitoring`), with difficulty / length / timer controls. Questions carry a `domain` and a short free-text `topic` slug (e.g. `"rbac"`, `"nsg"`).

The sibling PL-300 app instead lets learners pick a **Microsoft Learn module** (the unit people actually study), grouped under learning-path headings. It achieves this without a module table: each question carries a `tags text[]` array and stores the module **title** in `topic`. This spec brings the same model to AZ-104.

This is predominantly a **data remodel of a live production database**, not a greenfield build — that framing drives every requirement below.

## User Scenarios & Testing *(mandatory)*

### User Story 1 — A learner picks a Learn module to quiz on (Priority: P1)

On the Quiz screen, instead of choosing a broad exam domain, the learner sees the Microsoft Learn modules that make up AZ-104, grouped under their learning-path headings and ordered by study sequence. Each module shows how many MCQs it has. Selecting a module starts a quiz drawn from that module's questions.

**Why this priority**: This is the feature. Module-level granularity matches how the Microsoft Learn curriculum is structured and how learners progress, making study sessions map 1:1 to what they just read.

**Independent Test**: Open `/learn/quiz`. Verify modules appear grouped by learning path, each with a question count, sorted by study order. Pick a module, start, and confirm every served question belongs to that module.

**Acceptance Scenarios**:

1. **Given** the question bank is tagged by module, **When** the learner opens the Quiz select page, **Then** they see one entry per module with an MCQ count, grouped under the correct learning-path heading, ordered by study sequence.
2. **Given** a learner selects a module, **When** they start the session, **Then** only that module's MCQs are served.
3. **Given** an "All modules" option, **When** selected, **Then** questions are drawn across every module.
4. **Given** a module with zero MCQs, **When** the list renders, **Then** it is either hidden or clearly shown as empty (0) and not startable.

---

### User Story 2 — The bank is re-tagged by module without losing data or history (Priority: P1)

The existing 30 hand-authored MCQs (and, optionally, the 59 product-id items) are re-tagged so each carries its Learn module identity. No question IDs change, and no learner's existing progress is orphaned.

**Why this priority**: The port is worthless if it corrupts the live bank or destroys `user_progress`/`sessions` history. Preserving IDs and history is a hard constraint, not a nicety.

**Independent Test**: After re-tagging and re-seeding on a Supabase branch, verify: question count unchanged (30 MCQ + 59 product-id), every MCQ row's `id` unchanged, every MCQ has a non-empty `tags` array with a `module:` tag, and `user_progress` row count unchanged.

**Acceptance Scenarios**:

1. **Given** the re-tag seed rewrite, **When** re-seed runs, **Then** existing rows are updated in place (same `id`) and no rows are inserted or deleted.
2. **Given** an MCQ previously keyed by `topic` slug, **When** re-tagged, **Then** its `topic` becomes the module title and its old slug is preserved as a `concept:<slug>` tag.
3. **Given** `user_progress` rows referencing those MCQ ids, **When** re-seed completes, **Then** all such rows still resolve to a live question.

---

### User Story 3 — A maintainer can add/author MCQs with module tags (Priority: P2)

The seed/author tooling understands module tags, so new MCQs can be authored with a module identity and validated before they reach the bank.

**Why this priority**: Without tooling support the bank drifts — new questions would lack module tags and silently disappear from the picker. P2 because the re-tag in US2 unblocks the learner-facing feature first.

**Acceptance Scenarios**:

1. **Given** the module map, **When** a maintainer authors an MCQ for a module, **Then** validation requires a valid `module:` tag and a `topic` matching that module's title.
2. **Given** an MCQ with an unknown `module:` slug, **When** validated, **Then** it is rejected with a clear message before any write.

---

### Edge Cases

- **A `topic` rewrite orphans history keyed on `topic`.** If any progress/session/dashboard code keys on `topic` (PL-300's history uses `topic` as the module key), rewriting slugs→titles breaks it. MUST be audited before the data change (see FR-010).
- **A module has no authored MCQs yet.** The picker must handle empty modules gracefully (hide or show 0, not error).
- **A question belongs to more than one learning path.** Modelled via multiple `path:` tags plus a single `primary-path:` that controls grouping (PL-300 convention).
- **Re-seed classifies a tags-only change as "unchanged."** The current `seed_upsert_questions` compares only `content_hash`; a tags-only edit would be skipped. The RPC MUST compare all mutable columns (PL-300's `0016` fix).
- **Typo'd `module:` tag.** Because tags are free-form (no CHECK), a typo silently creates a phantom module; validation tooling (US3) is the guard.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: `public.questions` MUST gain a `tags text[] not null default '{}'` column with a GIN index.
- **FR-002**: `seed_upsert_questions` MUST read/write `tags` and MUST classify a row as changed when ANY mutable column (including `tags` and `topic`) differs — not only `content_hash`.
- **FR-003**: Each MCQ MUST carry its module identity as: `topic` = the module's canonical title, plus tags `module:<slug>`, one or more `path:<lpN>`, exactly one `primary-path:<lpN>`, `order:<n>` (study order), and its `domain` and `level:<1|2|3>`.
- **FR-004**: The existing MCQ IDs MUST NOT change during the re-tag.
- **FR-005**: The re-tag MUST be expressed as a rewrite of the seed content (`supabase/seed/content/mcq.json`) applied via the idempotent seed RPC — NOT as ad-hoc SQL `UPDATE`s — so content files remain the source of truth.
- **FR-006**: A module registry MUST exist (slug → title, learning paths, primary path, study order), derived from the `bank/knowledge/lp{N}-module{M}-*.md` filenames and their `**Microsoft Learn URL:**` / `**Learning Path:**` headers. It MUST be available to both tooling and frontend.
- **FR-007**: The Quiz select page MUST render modules grouped under learning-path headings, each with a live MCQ count, ordered by study sequence, plus an "All modules" option.
- **FR-008**: Selecting a module MUST start a quiz filtered to that module (by `topic` = module title), and the session page MUST honor that filter.
- **FR-009**: The question fetch layer MUST select and return `tags`, and `BaseQuestion` MUST include `tags`.
- **FR-010**: Before any `topic` rewrite, the change MUST audit every consumer of `topic` (frontend store, `sessions`, `user_progress`, dashboards) and either preserve compatibility or migrate those consumers in the same change.
- **FR-011**: The entire data remodel MUST be rehearsed on a Supabase branch and verified (counts, IDs, tags, history intact) before it is applied to production.
- **FR-012**: The authoring/seed tooling MUST validate that each MCQ's `module:` tag exists in the module registry and that `topic` matches the registered title.
- **FR-013**: The feature MUST NOT change question IDs, delete questions, or reduce the MCQ/product-id counts (30/59) as a side effect.

### Key Entities

- **Module**: A Microsoft Learn module — `slug`, canonical `title`, the learning path(s) it belongs to, its `primaryPath`, and `order` within study sequence.
- **LearningPath**: `id` (`lp1`…`lpN`), `title`, ordered list of module slugs. (AZ-104 has ~6 paths / ~28 modules per the bank.)
- **Question.tags**: The free-form string array carrying module identity (`module:`, `path:`, `primary-path:`, `order:`, `level:`, `domain`, and preserved `concept:` slug).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: After the feature ships, the Quiz select page lists AZ-104's Learn modules grouped by path with accurate per-module MCQ counts, verified against the module registry.
- **SC-002**: Starting a module quiz serves only that module's MCQs in 100% of sessions.
- **SC-003**: Post-re-tag, the production MCQ count is still 30, product-id still 59, every MCQ id is unchanged, and `user_progress` row count is unchanged.
- **SC-004**: Every MCQ in the bank carries a `module:` tag that resolves in the module registry (zero phantom modules).
- **SC-005**: The remodel was applied to production only after a green rehearsal on a Supabase branch.

## Assumptions

- PL-300 is the reference model; AZ-104 follows its tags-as-convention approach (no `module` table, no CHECK on tag values) rather than a normalized schema, to stay aligned with the sibling app. A normalized module table is an explicitly-considered alternative (see `plan.md`).
- AZ-104's `bank/knowledge/` files are study notes, not quiz files, so PL-300's markdown quiz importer (`tools/import/md-quiz.ts`) CANNOT be reused as-is. The re-tag is a reviewed rewrite of the existing hand-authored JSON, not an import.
- The flashcard feature is already removed (app + data + tooling); only `mcq` and `product-id` types exist. The `0013` migration tightened `questions_type_chk` accordingly.
- Whether the product-id bank is also re-tagged by module is deferred; this spec's P1 is MCQs. The mechanism generalizes.
- The fate of the existing difficulty / length / timer controls on the Quiz picker is a design decision (PL-300 dropped them in favor of whole-module sessions) — see `plan.md`.
