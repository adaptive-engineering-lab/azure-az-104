-- 0015: AZ-104 LP1 is the "Prerequisites" learning path, whose modules (e.g.
-- Introduction to Azure Cloud Shell) are not one of the five scored exam
-- domains. Widen questions_domain_chk to accept 'prerequisites' so those
-- questions can be seeded. Idempotent (drop-if-exists then add).

alter table public.questions drop constraint if exists questions_domain_chk;
alter table public.questions
  add constraint questions_domain_chk
  check (domain in (
    'identity-governance',
    'storage',
    'compute',
    'networking',
    'monitoring',
    'prerequisites'
  ));
