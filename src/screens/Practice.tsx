import { useEffect, useState } from 'react';
import { BREATH_PATTERNS, positionAt, type BreathPattern } from '../lib/breathing';
import { SafetyNotice } from '../components/SafetyNotice';

// Grounding steps follow a common 5-4-3-2-1 attention exercise. Wording is general
// self-help, not a clinically reviewed protocol.
const GROUNDING_STEPS = [
  'Name 5 things you can see.',
  'Notice 4 things you can feel, such as your feet on the floor or the chair under you.',
  'Listen for 3 sounds near you.',
  'Notice 2 things you can smell, or 2 scents you like.',
  'Name 1 thing you can taste, or take a sip of water.',
];

const SKILLS = [
  {
    name: 'Thought records (CBT)',
    summary: 'Cognitive behavioural therapy (CBT) is a structured approach to noticing thoughts, testing them against evidence, and choosing more balanced ones.',
  },
  {
    name: 'Distress tolerance (DBT)',
    summary: 'Dialectical behaviour therapy (DBT) includes skills for getting through intense moments without making them worse, such as paced breathing and TIPP-style body cooling.',
  },
  {
    name: 'Opposite action (DBT)',
    summary: 'Doing the small action that is opposite to the urge in the moment, when the urge is not serving you. Introduced in a therapist-guided setting.',
  },
];

function BreathingPractice() {
  const [patternId, setPatternId] = useState<string>(BREATH_PATTERNS[0].id);
  const pattern: BreathPattern = BREATH_PATTERNS.find((p) => p.id === patternId) ?? BREATH_PATTERNS[0];
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const position = positionAt(pattern, elapsed);

  return (
    <div>
      <label className="field">
        <span>Pattern</span>
        <select
          value={pattern.id}
          onChange={(e) => {
            setPatternId(e.target.value);
            setElapsed(0);
            setRunning(false);
          }}
        >
          {BREATH_PATTERNS.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </label>
      <p className="muted">{pattern.description}</p>

      <div className="breath-display" aria-live="polite">
        <p className="breath-label">{running || elapsed > 0 ? position.label : 'Ready when you are'}</p>
        <p className="breath-count">{running || elapsed > 0 ? position.secondsRemaining : '-'}</p>
      </div>

      <div className="row">
        <button type="button" className="primary" onClick={() => setRunning((r) => !r)}>
          {running ? 'Pause' : 'Start'}
        </button>
        <button type="button" onClick={() => { setRunning(false); setElapsed(0); }}>
          Reset
        </button>
      </div>
      <p className="muted">Breathe at a comfortable pace. Stop if you feel dizzy or unwell.</p>
    </div>
  );
}

export function PracticeScreen() {
  return (
    <section aria-labelledby="practice-heading">
      <h2 id="practice-heading">Practice</h2>
      <p>Short practices you can do anywhere. None of them is a treatment on its own.</p>

      <h3>Paced breathing</h3>
      <BreathingPractice />

      <h3>Grounding (5-4-3-2-1)</h3>
      <ol className="steps">
        {GROUNDING_STEPS.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>

      <h3>CBT and DBT skills</h3>
      <p className="badge">Reading only: content not yet clinician-reviewed</p>
      <ul className="skills">
        {SKILLS.map((skill) => (
          <li key={skill.name}>
            <strong>{skill.name}</strong>
            <p>{skill.summary}</p>
          </li>
        ))}
      </ul>

      <SafetyNotice />
    </section>
  );
}
