import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../lib/routes';
import { useModules } from '../lib/questions/useModules';
import { useAuth } from '../lib/auth/AuthProvider';
import { useQuizSummaries } from '../lib/history/useQuizSummaries';
import { summaryKey } from '../lib/history/rules';
import type { QuizAttemptSummary } from '../lib/history/types';
import { AttemptCountBadge } from '../components/history/AttemptCountBadge';

// A quiz across "All modules" is capped to a mixed set of this length;
// a single module delivers all of its questions. "Quick 5" runs a short set.
const ALL_MODULES_QUIZ_LENGTH = 20;
const QUICK_QUIZ_LENGTH = 5;

export default function QuizSelectPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { modules, loading, error } = useModules('mcq');
  const { user } = useAuth();
  // Attempt counts per quiz for the signed-in learner; empty for guests.
  const { summaries } = useQuizSummaries(user?.id);

  // null = "All modules". A module's `topic` is its Microsoft Learn title.
  const [topic, setTopic] = useState<string | null>(null);

  // Honor a deep link (?topic=…) once the modules have loaded.
  useEffect(() => {
    const t = searchParams.get('topic');
    if (t && modules.some((m) => m.topic === t)) setTopic(t);
  }, [searchParams, modules]);

  const selected = useMemo(() => modules.find((m) => m.topic === topic) ?? null, [modules, topic]);
  const allCount = useMemo(() => modules.reduce((n, m) => n + m.count, 0), [modules]);
  const poolSize = topic === null ? allCount : selected?.count ?? 0;
  // How many a full "Start quiz" delivers: every question in a module, or a
  // capped mixed set across all modules.
  const fullLength = topic === null ? Math.min(allCount, ALL_MODULES_QUIZ_LENGTH) : poolSize;

  function start(count?: number) {
    const p = new URLSearchParams();
    if (topic) p.set('topic', topic);
    if (count != null) p.set('count', String(count));
    const qs = p.toString();
    navigate(`${ROUTES.quiz}/session${qs ? `?${qs}` : ''}`);
  }

  // The action row appears inline beneath whichever module (or "All modules")
  // is selected, so a quiz starts from the module without scrolling. "Start
  // quiz" on a single module passes no count — the session page then serves
  // every question; "All modules" passes its cap.
  const actions = (
    <div className="mb-1 mt-1 flex gap-2">
      <button
        type="button"
        onClick={() => start(topic === null ? ALL_MODULES_QUIZ_LENGTH : undefined)}
        disabled={poolSize === 0}
        className="flex-1 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg disabled:opacity-50"
      >
        {poolSize === 0
          ? 'Start quiz'
          : `Start quiz (${fullLength} question${fullLength === 1 ? '' : 's'})`}
      </button>
      <button
        type="button"
        onClick={() => start(QUICK_QUIZ_LENGTH)}
        disabled={poolSize === 0}
        className="rounded-md border border-divider px-4 py-2.5 text-sm font-semibold text-fg disabled:opacity-50"
      >
        Quick {QUICK_QUIZ_LENGTH}
      </button>
    </div>
  );

  return (
    <section className="mx-auto w-full max-w-2xl">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Quiz</h1>
        <p className="mt-1 text-fg-muted">Pick a Microsoft Learn module — or all of them — to start.</p>
      </header>

      <Fieldset legend="Module">
        {loading ? (
          <p className="text-sm text-fg-muted">Loading modules…</p>
        ) : error ? (
          <p className="text-sm text-error">{error}</p>
        ) : modules.length === 0 ? (
          <p className="text-sm text-fg-muted">No MCQ modules available yet.</p>
        ) : (
          <div className="space-y-1">
            <ModulePill
              active={topic === null}
              onClick={() => setTopic(null)}
              count={allCount}
              summary={summaries.get(summaryKey(null))}
            >
              All modules
            </ModulePill>
            {topic === null && actions}
            {modules.map((m) => (
              <div key={m.topic}>
                {m.startsPath && m.pathTitle && (
                  <h3 className="mb-1 mt-4 px-1 text-xs font-semibold uppercase tracking-wide text-fg-muted">
                    {m.pathTitle}
                  </h3>
                )}
                <ModulePill
                  active={topic === m.topic}
                  onClick={() => setTopic(m.topic)}
                  count={m.count}
                  summary={summaries.get(summaryKey(m.topic))}
                >
                  {m.topic}
                </ModulePill>
                {topic === m.topic && actions}
              </div>
            ))}
          </div>
        )}
      </Fieldset>
    </section>
  );
}

function Fieldset({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset className="mt-4 rounded-lg bg-bg-elevated p-4">
      <legend className="px-1 text-sm font-semibold text-fg-muted">{legend}</legend>
      <div className="mt-2">{children}</div>
    </fieldset>
  );
}

function ModulePill({
  active,
  onClick,
  count,
  summary,
  children,
}: {
  active: boolean;
  onClick: () => void;
  count: number;
  summary?: QuizAttemptSummary;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={[
        'flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm font-medium',
        active ? 'bg-accent text-accent-fg' : 'bg-bg text-fg',
      ].join(' ')}
    >
      <span className="flex-1">
        <span className="block">{children}</span>
        <AttemptCountBadge summary={summary} />
      </span>
      <span className={`text-xs ${active ? 'text-accent-fg/80' : 'text-fg-muted'}`}>{count}</span>
    </button>
  );
}
