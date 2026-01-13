import { describe, expect, it } from 'vitest';

import { estimateCost } from '@/lib/billing/usage';

describe('estimateCost', () => {
  it('calculates overage when minutes exceed included', () => {
    const result = estimateCost(500, 'pilot');
    expect(result.overageMinutes).toBe(200);
    expect(result.total).toBeGreaterThan(result.basePrice);
  });

  it('returns base price when within included minutes', () => {
    const result = estimateCost(200, 'pilot');
    expect(result.overageMinutes).toBe(0);
    expect(result.total).toBe(result.basePrice);
  });
});
