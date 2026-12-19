import { useState } from 'react';
import { GRATITUDE_PROMPTS, createEntry, sortNewestFirst, validateEntryText, type JournalEntry, type JournalKind } from '../lib/journal';
import { useStoredState } from '../lib/useStoredState';

function dayOfYearIndex(date: Date, modulo: number): number {
  const start = new Date(date.getFullYear(), 0, 0).getTime();
  const day = Math.floor((date.getTime() - start) / 86_400_000);
  return day % modulo;
}

function newId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function JournalScreen() {
  const [entries, setEntries] = useStoredState<JournalEntry[]>('journal', []);
  const [kind, setKind] = useState<JournalKind>('free');
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);

  const now = new Date();
  const prompt = GRATITUDE_PROMPTS[dayOfYearIndex(now, GRATITUDE_PROMPTS.length)];

  function save() {
    const problem = validateEntryText(text);
    if (problem) {
      setError(problem);
      return;
    }
    setEntries([createEntry(kind, text, new Date(), newId()), ...entries]);
    setText('');
    setError(null);
  }

  function remove(id: string) {
    setEntries(entries.filter((entry) => entry.id !== id));
  }

  return (
    <section aria-labelledby="journal-heading">
      <h2 id="journal-heading">Journal</h2>
      <p>Write freely, or use a gratitude prompt. Entries stay on this device.</p>

      <div className="segmented" role="group" aria-label="Entry type">
        <button type="button" className={kind === 'free' ? 'active' : ''} aria-pressed={kind === 'free'} onClick={() => setKind('free')}>
          Free reflection
        </button>
        <button type="button" className={kind === 'gratitude' ? 'active' : ''} aria-pressed={kind === 'gratitude'} onClick={() => setKind('gratitude')}>
          Gratitude
        </button>
      </div>

      {kind === 'gratitude' && <p className="prompt">Today's prompt: {prompt}</p>}

      <label className="field">
        <span>Your entry</span>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={6} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button type="button" className="primary" onClick={save}>Save entry</button>

      <h3>Earlier entries</h3>
      {entries.length === 0 && <p className="muted">Nothing here yet. A single sentence is enough.</p>}
      <ul className="entries">
        {sortNewestFirst(entries).map((entry) => (
          <li key={entry.id}>
            <div className="entry-meta">
              <time dateTime={entry.createdAt}>{new Date(entry.createdAt).toLocaleString()}</time>
              <span className="tag">{entry.kind === 'gratitude' ? 'Gratitude' : 'Reflection'}</span>
            </div>
            <p className="entry-text">{entry.text}</p>
            <button type="button" className="link" onClick={() => remove(entry.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
