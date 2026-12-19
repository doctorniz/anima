import { useState } from 'react';
import { MOOD_LABELS, PRACTICE_TITLES, localDateKey, suggestPractice, type CheckIn, type MoodLevel } from '../lib/checkin';
import { useStoredState } from '../lib/useStoredState';
import { SafetyNotice } from '../components/SafetyNotice';

const MOODS: MoodLevel[] = [1, 2, 3, 4, 5];

export function TodayScreen() {
  const [checkIns, setCheckIns] = useStoredState<CheckIn[]>('checkins', []);
  const today = localDateKey(new Date());
  const todaysCheckIn = checkIns.find((c) => c.date === today);

  const [mood, setMood] = useState<MoodLevel | null>(todaysCheckIn?.mood ?? null);
  const [note, setNote] = useState(todaysCheckIn?.note ?? '');
  const [saved, setSaved] = useState(false);

  function save() {
    if (mood === null) return;
    const entry: CheckIn = { date: today, mood, note: note.trim() };
    // One check-in per day: replace today's entry, keep the rest.
    setCheckIns([...checkIns.filter((c) => c.date !== today), entry]);
    setSaved(true);
  }

  return (
    <section aria-labelledby="today-heading">
      <h2 id="today-heading">Today</h2>
      <p>How are you, roughly, right now? There is no right answer.</p>

      <fieldset className="mood-scale">
        <legend>Mood check-in</legend>
        {MOODS.map((level) => (
          <label key={level} className={mood === level ? 'mood selected' : 'mood'}>
            <input
              type="radio"
              name="mood"
              value={level}
              checked={mood === level}
              onChange={() => {
                setMood(level);
                setSaved(false);
              }}
            />
            <span>{level}</span>
            <small>{MOOD_LABELS[level]}</small>
          </label>
        ))}
      </fieldset>

      <label className="field">
        <span>A note, if you like</span>
        <textarea
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
            setSaved(false);
          }}
          rows={3}
          maxLength={500}
        />
      </label>

      <button type="button" className="primary" onClick={save} disabled={mood === null}>
        Save check-in
      </button>
      {saved && <p role="status">Saved on this device.</p>}

      {mood !== null && (
        <div className="suggestion">
          <h3>A suggestion for now</h3>
          <p>{PRACTICE_TITLES[suggestPractice(mood)]}</p>
          <p className="muted">Take it or leave it. You can pick any practice in the Practice tab.</p>
        </div>
      )}

      {mood !== null && mood <= 2 && <SafetyNotice />}
    </section>
  );
}
