import { useState } from 'react';
import { STRENGTH_PROMPTS, addAffirmation, removeAffirmation, validateAffirmation, MAX_AFFIRMATIONS } from '../lib/strengths';
import { useStoredState } from '../lib/useStoredState';

export function StrengthsScreen() {
  const [affirmations, setAffirmations] = useStoredState<string[]>('affirmations', []);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);

  function add() {
    const problem = validateAffirmation(draft, affirmations);
    if (problem) {
      setError(problem);
      return;
    }
    setAffirmations(addAffirmation(affirmations, draft));
    setDraft('');
    setError(null);
  }

  return (
    <section aria-labelledby="strengths-heading">
      <h2 id="strengths-heading">Strengths</h2>
      <p>
        Affirmations work best when you can believe them. Write sentences in your own words,
        and only keep the ones that feel true to you.
      </p>

      <h3>Reflect on your strengths</h3>
      <ul>
        {STRENGTH_PROMPTS.map((prompt) => (
          <li key={prompt}>{prompt}</li>
        ))}
      </ul>

      <h3>Your affirmations</h3>
      <label className="field">
        <span>New affirmation ({affirmations.length}/{MAX_AFFIRMATIONS})</span>
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="For example: I can take this one step at a time."
        />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button type="button" className="primary" onClick={add}>Add</button>

      {affirmations.length === 0 ? (
        <p className="muted">No affirmations yet. Anima will not write them for you.</p>
      ) : (
        <ul className="affirmations">
          {affirmations.map((text, index) => (
            <li key={`${index}-${text}`}>
              <span>{text}</span>
              <button type="button" className="link" onClick={() => setAffirmations(removeAffirmation(affirmations, index))}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
