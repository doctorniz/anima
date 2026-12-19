// Paced breathing. A pattern is a loop of timed phases. The timing logic is pure
// so it can be tested without a browser timer.

export interface BreathPhase {
  label: string;
  seconds: number;
}

export interface BreathPattern {
  id: string;
  name: string;
  description: string;
  phases: readonly BreathPhase[];
}

export const BREATH_PATTERNS: readonly BreathPattern[] = [
  {
    id: 'box',
    name: 'Box breathing (4-4-4-4)',
    description: 'Equal parts in, hold, out and hold. Often used to settle attention before a demanding task.',
    phases: [
      { label: 'Breathe in', seconds: 4 },
      { label: 'Hold', seconds: 4 },
      { label: 'Breathe out', seconds: 4 },
      { label: 'Hold', seconds: 4 },
    ],
  },
  {
    id: 'long-exhale',
    name: 'Long exhale (4-6)',
    description: 'A longer out-breath than in-breath. A simple way to slow the pace down.',
    phases: [
      { label: 'Breathe in', seconds: 4 },
      { label: 'Breathe out', seconds: 6 },
    ],
  },
];

export interface PhasePosition {
  phaseIndex: number;
  label: string;
  secondsIntoPhase: number;
  secondsRemaining: number;
  cycle: number; // 0-based count of completed full loops
}

export function cycleLengthSeconds(pattern: BreathPattern): number {
  return pattern.phases.reduce((sum, phase) => sum + phase.seconds, 0);
}

/** Where a session is after `elapsedSeconds`. Negative input is treated as zero. */
export function positionAt(pattern: BreathPattern, elapsedSeconds: number): PhasePosition {
  const total = cycleLengthSeconds(pattern);
  const elapsed = Math.max(0, elapsedSeconds);
  const cycle = Math.floor(elapsed / total);
  let offset = elapsed - cycle * total;

  for (let i = 0; i < pattern.phases.length; i += 1) {
    const phase = pattern.phases[i];
    if (offset < phase.seconds) {
      return {
        phaseIndex: i,
        label: phase.label,
        secondsIntoPhase: offset,
        secondsRemaining: phase.seconds - offset,
        cycle,
      };
    }
    offset -= phase.seconds;
  }

  // Unreachable for a valid pattern (every phase has seconds > 0), kept for type safety.
  const last = pattern.phases[pattern.phases.length - 1];
  return {
    phaseIndex: pattern.phases.length - 1,
    label: last.label,
    secondsIntoPhase: last.seconds,
    secondsRemaining: 0,
    cycle,
  };
}
