-- 0013: flashcard study mode removed. Now that every 'flashcard' row has been
-- deleted from public.questions, tighten questions_type_chk to the two
-- surviving types so a flashcard row can never be reintroduced via direct
-- insert. Written idempotently (drop-if-exists then add) so it is safe to
-- apply directly to an environment and again later via `supabase db push`.
--
-- NOTE: sessions_mode_chk is intentionally left allowing 'flashcards'.
-- Historical rows in public.sessions legitimately recorded that mode, and we
-- keep that history; the app no longer writes it.

alter table public.questions drop constraint if exists questions_type_chk;
alter table public.questions
  add constraint questions_type_chk
  check (type in ('mcq', 'product-id'));
