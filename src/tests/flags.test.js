import countries from '../components/data/flags.js';
import { describe, it, expect } from 'vitest';

describe('Flag data integrity', () => {
  it('contains exactly 772 flags', () => {
    expect(countries).toHaveLength(772);
  });

  it.each(['2x1', '3x2', 'square', 'circle'])(
    'contains 193 flags in %s format',
    (ratio) => {
      const flags = countries.filter(
        country => country.ratio === ratio
      );

      expect(flags).toHaveLength(193);
    }
  );

  it('contains no duplicate flag entries', () => {
    const keys = countries.map(
      country => `${country.id}-${country.ratio}`
    );

    expect(new Set(keys).size).toBe(countries.length);
  });

  it('contains complete country metadata', () => {
    countries.forEach(country => {
      expect(country.id).toBeTruthy();
      expect(country.name).toBeTruthy();
      expect(country.type).toBeTruthy();
      expect(country.continent).toBeTruthy();
      expect(country.type).not.toBe('unknown');
      expect(country.continent).not.toBe('unknown');
    });
  });

  it('contains SVG references for every flag', () => {
    countries.forEach(country => {
      expect(country.svg).toBeTruthy();
      expect(typeof country.svg).toBe('string');
    });
  });
});