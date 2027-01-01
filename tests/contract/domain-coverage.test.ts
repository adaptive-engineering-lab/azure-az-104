import { describe, it, expect, beforeAll } from 'vitest';
import { anonClient } from '../../tools/test-helpers/clients.js';

// Product-ID still spans the five scored exam domains. MCQs are being rebuilt
// module-by-module in the quiz format (spec 014); currently only LP1 Module 1
// is seeded, under the 'prerequisites' path, so MCQ coverage is asserted there.
const EXAM_DOMAINS = [
  'identity-governance',
  'storage',
  'compute',
  'networking',
  'monitoring',
] as const;

describe('Domain coverage (T010 / SC-002 / FR-006)', () => {
  let rows: Array<{ domain: string; type: string }>;

  beforeAll(async () => {
    const { data, error } = await anonClient().from('questions').select('domain, type');
    expect(error).toBeNull();
    rows = (data ?? []) as Array<{ domain: string; type: string }>;
  });

  it('seeds at least 50 questions', () => {
    expect(rows.length).toBeGreaterThanOrEqual(50);
  });

  for (const domain of EXAM_DOMAINS) {
    it(`product-id covers ${domain} with at least one item`, () => {
      const matches = rows.filter((r) => r.domain === domain && r.type === 'product-id');
      expect(matches.length, `no product-id found for domain ${domain}`).toBeGreaterThanOrEqual(1);
    });
  }

  it('mcq covers the prerequisites path (LP1 Module 1)', () => {
    const matches = rows.filter((r) => r.domain === 'prerequisites' && r.type === 'mcq');
    expect(matches.length, 'no prerequisites mcq seeded').toBeGreaterThanOrEqual(1);
  });
});
