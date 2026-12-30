import { describe, it, expect, vi } from 'vitest';

vi.mock('../components/data/constants/dataCountryFlags.js', () => ({
  default: {}
}));

import countries from '../components/data/flags.js';

describe('Flag metadata fallback', () => {
  it('uses unknown when country metadata is missing', () => {
    expect(countries).toHaveLength(772);

    countries.forEach(country => {
      expect(country.type).toBe('unknown');
      expect(country.continent).toBe('unknown');
    });
  });
});