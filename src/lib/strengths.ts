// Strengths and affirmations. Affirmations are only useful when the person can
// believe them, so Anima keeps the list in the person's own words and does not
// generate praise on their behalf.

export const MAX_AFFIRMATIONS = 50;
export const MAX_AFFIRMATION_LENGTH = 200;

export const STRENGTH_PROMPTS: readonly string[] = [
  'Recall a time you got through something hard. What did you draw on?',
  'What do friends or colleagues come to you for?',
  'When do you feel most like yourself? What strengths are active then?',
];

/** Returns an error message, or null when a new affirmation can be added. */
export function validateAffirmation(text: string, existing: readonly string[]): string | null {
  const trimmed = text.trim();
  if (trimmed.length === 0) return 'Write the sentence in your own words first.';
  if (trimmed.length > MAX_AFFIRMATION_LENGTH) {
    return `Keep affirmations under ${MAX_AFFIRMATION_LENGTH} characters.`;
  }
  if (existing.length >= MAX_AFFIRMATIONS) {
    return `You can keep up to ${MAX_AFFIRMATIONS} affirmations. Remove one to add another.`;
  }
  const lower = trimmed.toLowerCase();
  if (existing.some((item) => item.trim().toLowerCase() === lower)) {
    return 'That affirmation is already on your list.';
  }
  return null;
}

/** Returns a new list with the affirmation added. Throws if invalid. */
export function addAffirmation(list: readonly string[], text: string): string[] {
  const error = validateAffirmation(text, list);
  if (error) throw new Error(error);
  return [...list, text.trim()];
}

/** Returns a new list without the item at `index`. Out-of-range indexes change nothing. */
export function removeAffirmation(list: readonly string[], index: number): string[] {
  return list.filter((_, i) => i !== index);
}
