// Journal entries: free reflection and gratitude notes.
// Design rules: no streaks, no scores, no "you missed a day" messages.

export type JournalKind = 'free' | 'gratitude';

export interface JournalEntry {
  id: string;
  kind: JournalKind;
  createdAt: string; // ISO 8601 timestamp
  text: string;
}

export const MAX_ENTRY_LENGTH = 5000;

export const GRATITUDE_PROMPTS: readonly string[] = [
  'Name one small thing from today that went a little better than you expected.',
  'Who is someone you are glad to have around, and what do they add to your life?',
  'What is something your body did for you today that you usually take for granted?',
];

/** Returns an error message for invalid entry text, or null when the text is acceptable. */
export function validateEntryText(text: string): string | null {
  const trimmed = text.trim();
  if (trimmed.length === 0) return 'Write a few words first. An empty entry is not saved.';
  if (trimmed.length > MAX_ENTRY_LENGTH) {
    return `Entries are limited to ${MAX_ENTRY_LENGTH} characters.`;
  }
  return null;
}

/** Builds a new entry. Throws if the text is invalid, so callers validate first. */
export function createEntry(
  kind: JournalKind,
  text: string,
  now: Date,
  id: string,
): JournalEntry {
  const error = validateEntryText(text);
  if (error) throw new Error(error);
  return { id, kind, createdAt: now.toISOString(), text: text.trim() };
}

/** Newest first, without changing the input array. */
export function sortNewestFirst(entries: readonly JournalEntry[]): JournalEntry[] {
  return [...entries].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
