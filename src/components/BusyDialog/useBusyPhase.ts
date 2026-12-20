import { useEffect, useState } from 'react';
import { motionIndicatorMax, motionDialogEscalate } from '../../tokens/tokens.js';

export type BusyPhase = 'indicator' | 'dialog';

const ms = (t: { value: number; unit: string }) => t.value * (t.unit === 's' ? 1000 : 1);

/**
 * Implements the Aria timing rule:
 * - Show the bare activity indicator when duration is unknown or under 4 s.
 * - Escalate to a dialog with elapsed time and Cancel after 30 s, or immediately when the task is known to exceed 30 s.
 */
export function useBusyPhase(startedAt: number, expectedMs?: number): { phase: BusyPhase; elapsedMs: number } {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const elapsedMs = now - startedAt;
  const escalate = ms(motionDialogEscalate);
  const phase: BusyPhase = (expectedMs !== undefined && expectedMs > escalate) || elapsedMs > escalate ? 'dialog' : 'indicator';
  return { phase, elapsedMs };
}

/** True when a progress bar should be used instead of an indicator: duration is known and over 4 s. */
export const shouldShowProgress = (expectedMs?: number) => expectedMs !== undefined && expectedMs > ms(motionIndicatorMax);
