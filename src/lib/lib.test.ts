import { describe, expect, it } from 'vitest';
import { BREATH_PATTERNS, cycleLengthSeconds, positionAt } from './breathing';
import { createEntry, sortNewestFirst, validateEntryText, type JournalEntry } from './journal';
import { isMoodLevel, localDateKey, suggestPractice } from './checkin';
import { addAffirmation, MAX_AFFIRMATIONS, removeAffirmation, validateAffirmation } from './strengths';
import { loadItem, saveItem, STORAGE_PREFIX, type KeyValueStore } from './storage';

function memoryStore(): KeyValueStore & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key) => (data.has(key) ? (data.get(key) as string) : null),
    setItem: (key, value) => {
      data.set(key, value);
    },
  };
}

describe('storage', () => {
  it('returns the fallback when nothing is stored', () => {
    expect(loadItem(memoryStore(), 'missing', [1, 2])).toEqual([1, 2]);
  });

  it('round-trips JSON under the Anima namespace', () => {
    const store = memoryStore();
    saveItem(store, 'thing', { a: 1 });
    expect(store.data.has(`${STORAGE_PREFIX}thing`)).toBe(true);
    expect(loadItem(store, 'thing', null)).toEqual({ a: 1 });
  });

  it('falls back when stored data is not valid JSON', () => {
    const store = memoryStore();
    store.setItem(`${STORAGE_PREFIX}broken`, '{not json');
    expect(loadItem(store, 'broken', 'fallback')).toBe('fallback');
  });
});

describe('journal', () => {
  const now = new Date('2026-06-01T08:30:00.000Z');

  it('rejects empty and whitespace-only text', () => {
    expect(validateEntryText('   ')).not.toBeNull();
    expect(() => createEntry('free', '  ', now, 'x')).toThrow();
  });

  it('rejects text longer than the limit', () => {
    expect(validateEntryText('a'.repeat(5001))).not.toBeNull();
  });

  it('trims text and stores an ISO timestamp', () => {
    const entry = createEntry('gratitude', '  Warm bread  ', now, 'id-1');
    expect(entry).toEqual({
      id: 'id-1',
      kind: 'gratitude',
      createdAt: '2026-06-01T08:30:00.000Z',
      text: 'Warm bread',
    });
  });

  it('sorts newest first without mutating the input', () => {
    const older: JournalEntry = { id: 'a', kind: 'free', createdAt: '2026-01-01T00:00:00.000Z', text: 'a' };
    const newer: JournalEntry = { id: 'b', kind: 'free', createdAt: '2026-02-01T00:00:00.000Z', text: 'b' };
    const input = [older, newer];
    expect(sortNewestFirst(input).map((e) => e.id)).toEqual(['b', 'a']);
    expect(input.map((e) => e.id)).toEqual(['a', 'b']);
  });
});

describe('breathing', () => {
  const box = BREATH_PATTERNS.find((p) => p.id === 'box');
  if (!box) throw new Error('box pattern missing');

  it('computes the cycle length', () => {
    expect(cycleLengthSeconds(box)).toBe(16);
  });

  it('starts at the first phase with its full duration remaining', () => {
    expect(positionAt(box, 0)).toEqual({
      phaseIndex: 0,
      label: 'Breathe in',
      secondsIntoPhase: 0,
      secondsRemaining: 4,
      cycle: 0,
    });
  });

  it('moves through phases and counts completed cycles', () => {
    expect(positionAt(box, 5).label).toBe('Hold');
    expect(positionAt(box, 9).label).toBe('Breathe out');
    expect(positionAt(box, 13).label).toBe('Hold');
    const second = positionAt(box, 17);
    expect(second.label).toBe('Breathe in');
    expect(second.cycle).toBe(1);
  });

  it('treats negative elapsed time as zero', () => {
    expect(positionAt(box, -10).label).toBe('Breathe in');
  });
});

describe('check-in', () => {
  it('accepts only the five mood levels', () => {
    expect(isMoodLevel(3)).toBe(true);
    expect(isMoodLevel(0)).toBe(false);
    expect(isMoodLevel(6)).toBe(false);
    expect(isMoodLevel('3')).toBe(false);
  });

  it('suggests a practice from the rating', () => {
    expect(suggestPractice(1)).toBe('grounding');
    expect(suggestPractice(2)).toBe('grounding');
    expect(suggestPractice(3)).toBe('breathing');
    expect(suggestPractice(5)).toBe('gratitude');
  });

  it('uses the local calendar day, not UTC', () => {
    expect(localDateKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });
});

describe('strengths and affirmations', () => {
  it('adds a trimmed affirmation', () => {
    expect(addAffirmation([], '  I can ask for help.  ')).toEqual(['I can ask for help.']);
  });

  it('rejects duplicates regardless of case', () => {
    expect(validateAffirmation('i can ask for help.', ['I can ask for help.'])).not.toBeNull();
  });

  it('rejects empty text and a full list', () => {
    expect(validateAffirmation(' ', [])).not.toBeNull();
    const full = Array.from({ length: MAX_AFFIRMATIONS }, (_, i) => `item ${i}`);
    expect(validateAffirmation('new one', full)).not.toBeNull();
  });

  it('removes by index and ignores out-of-range indexes', () => {
    expect(removeAffirmation(['a', 'b', 'c'], 1)).toEqual(['a', 'c']);
    expect(removeAffirmation(['a'], 5)).toEqual(['a']);
  });
});
