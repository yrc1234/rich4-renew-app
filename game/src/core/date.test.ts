/** The start date: a random day of January 2025, never the system's date. */
import { describe, expect, it } from 'vitest';
import { day, month, randomStartDate, year } from './date';

describe('randomStartDate', () => {
  it('is always a day of January 2025, from the 1st to the 31st', () => {
    for (const r of [0, 0.5, 0.999999, 1]) {
      const d = randomStartDate(() => r);
      expect(year(d)).toBe(2025);
      expect(month(d)).toBe(1);
      expect(day(d)).toBeGreaterThanOrEqual(1);
      expect(day(d)).toBeLessThanOrEqual(31);
    }
    expect(day(randomStartDate(() => 0))).toBe(1);
    expect(day(randomStartDate(() => 0.999999))).toBe(31);
  });

  it('reaches every day of the month', () => {
    const seen = new Set<number>();
    for (let i = 0; i < 31; i++) seen.add(day(randomStartDate(() => i / 31)));
    expect(seen.size).toBe(31);
  });
});
