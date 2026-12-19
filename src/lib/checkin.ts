// Gentle daily check-in. A 1 to 5 self-rating with a suggested practice.
// This is a prompt for reflection, not an assessment of anyone's mental health.

export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export const MOOD_LABELS: Record<MoodLevel, string> = {
  1: 'Very low',
  2: 'Low',
  3: 'Okay',
  4: 'Good',
  5: 'Very good',
};

export type SuggestedPractice = 'grounding' | 'breathing' | 'gratitude';

export interface CheckIn {
  date: string; // YYYY-MM-DD, local calendar day
  mood: MoodLevel;
  note: string;
}

export function isMoodLevel(value: unknown): value is MoodLevel {
  return value === 1 || value === 2 || value === 3 || value === 4 || value === 5;
}

/** Suggests a practice from the rating. Purely a starting point the person can ignore. */
export function suggestPractice(mood: MoodLevel): SuggestedPractice {
  if (mood <= 2) return 'grounding';
  if (mood === 3) return 'breathing';
  return 'gratitude';
}

export const PRACTICE_TITLES: Record<SuggestedPractice, string> = {
  grounding: 'Grounding: notice five things you can see',
  breathing: 'Paced breathing: a few slow rounds',
  gratitude: 'Gratitude: write one thing you appreciated',
};

/** Local calendar date as YYYY-MM-DD (not UTC), so a check-in stays on the day it was made. */
export function localDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
