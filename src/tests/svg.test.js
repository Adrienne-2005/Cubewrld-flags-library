import { describe, it, expect } from 'vitest';

const flags = import.meta.glob(
  '../assets/optimized-flags/*/*.svg',
  {
    query: '?raw',
    import: 'default',
    eager: true,
  }
);

const dimensions = {
  '2x1': '0 0 1200 600',
  '3x2': '0 0 900 600',
  square: '0 0 600 600',
  circle: '0 0 600 600',
};

describe('SVG file integrity', () => {
  it.each(Object.entries(flags))(
    'validates %s',
    (path, content) => {
      const ratio = path.split('/').at(-2);
      const document = new DOMParser().parseFromString(
        content,
        'image/svg+xml'
      );
      const svg = document.documentElement;

      expect(document.querySelector('parsererror')).toBeNull();
      expect(svg.localName).toBe('svg');
      expect(svg.namespaceURI).toBe('http://www.w3.org/2000/svg');
      expect(svg.getAttribute('viewBox')).toBe(dimensions[ratio]);
      expect(svg.querySelectorAll('svg')).toHaveLength(0);
    }
  );
});