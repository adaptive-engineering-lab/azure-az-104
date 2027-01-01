import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../lib/routes';
import { useModules } from '../lib/questions/useModules';

const COUNTS = [5, 10, 20] as const;
const DIFFS = [1, 2, 3] as const;

export default function QuizSelectPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { modules, loading, error } = useModules('mcq');

  // null = "All modules". A module's `topic` is its Microsoft Learn title.
  const [topic, setTopic] = useState<string | null>(null);
  const [difficulty, setDifficulty] = useState<1 | 2 | 3>(2);
  const [count, setCount] = useState<5 | 10 | 20>(10);
  const [timer, setTimer] = useState(false);

  // Honor a deep link (?topic=…) once the modules have loaded.
  useEffect(() => {
    const t = searchParams.get('topic');
    if (t && modules.some((m) => m.topic === t)) setTopic(t);
  }, [searchParams, modules]);

  const selected = useMemo(() => modules.find((m) => m.topic === topic) ?? null, [modules, topic]);
  const allCount = useMemo(() => modules.reduce((n, m) => n + m.count, 0), [modules]);
  const poolSize = topic === null ? allCount : selected?.count ?? 0;
  const willDeliver = Math.min(poolSize, count);

  function start() {
    const p = new URLSearchParams({
      difficulty: String(difficulty),
      count: String(count),
      timer: timer ? '1' : '0',
    });
    if (topic) p.set('topic', topic);
    navigate(`${ROUTES.quiz}/session?${p.toString()}`);
  }

  return (
    <section className="mx-auto w-full max-w-2xl">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Quiz</h1>
        <p className="mt-1 text-fg-muted">
          Pick a Microsoft Learn module — or all of them — then your settings.
        </p>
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
            <ModulePill active={topic === null} onClick={() => setTopic(null)} count={allCount}>
              All modules
            </ModulePill>
            {modules.map((m) => (
              <div key={m.topic}>
                {m.startsPath && m.pathTitle && (
                  <h3 className="mb-1 mt-4 px-1 text-xs font-semibold uppercase tracking-wide text-fg-muted">
                    {m.pathTitle}
                  </h3>
                )}
                <ModulePill active={topic === m.topic} onClick={() => setTopic(m.topic)} count={m.count}>
                  {m.topic}
                </ModulePill>
              </div>
            ))}
          </div>
        )}
      </Fieldset>

      <Fieldset legend="Difficulty">
        <div className="flex gap-2">
          {DIFFS.map((d) => (
            <Pill key={d} active={difficulty === d} onClick={() => setDifficulty(d)}>
              {d === 1 ? 'Easy' : d === 2 ? 'Medium' : 'Hard'}
            </Pill>
          ))}
        </div>
      </Fieldset>

      <Fieldset legend="Number of questions">
        <div className="flex gap-2">
          {COUNTS.map((n) => (
            <Pill key={n} active={count === n} onClick={() => setCount(n)}>
              {n}
            </Pill>
          ))}
        </div>
      </Fieldset>

      <Fieldset legend="Timer (45s per question)">
        <label className="flex items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={timer}
            onChange={(e) => setTimer(e.target.checked)}
            className="h-4 w-4 accent-accent"
          />
          <span>Enable timer (AZ-104 exam pace)</span>
        </label>
      </Fieldset>

      {!loading && !error && (
        <p className="mt-4 text-xs text-fg-muted">
          {poolSize === 0
            ? `No MCQs available for ${topic ?? 'any module'} yet.`
            : `${poolSize} MCQ${poolSize === 1 ? '' : 's'} in ${topic ?? 'all modules'}. Difficulty is a preference — adjacent levels fill any gap.`}
        </p>
      )}

      <button
        type="button"
        onClick={start}
        disabled={poolSize === 0}
        className="mt-4 w-full rounded-md bg-accent px-4 py-3 text-base font-semibold text-accent-fg disabled:opacity-50"
      >
        {willDeliver < count ? `Start quiz (${willDeliver} questions)` : 'Start quiz'}
      </button>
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

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={[
        'flex-1 rounded-md px-3 py-2 text-sm font-medium',
        active ? 'bg-accent text-accent-fg' : 'bg-bg text-fg',
      ].join(' ')}
    >
      {children}
    </button>
  );
}

function ModulePill({
  active,
  onClick,
  count,
  children,
}: {
  active: boolean;
  onClick: () => void;
  count: number;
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
      <span className="flex-1">{children}</span>
      <span className={`text-xs ${active ? 'text-accent-fg/80' : 'text-fg-muted'}`}>{count}</span>
    </button>
  );
}
