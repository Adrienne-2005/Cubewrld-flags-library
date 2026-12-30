import { describe, it, expect } from 'vitest';

describe('Testing environment', () => {
  it('performs basic assertions', () => {
    expect(2 + 2).toBe(4);
  });

  it('supports the DOM environment', () => {
    expect(document.body).toBeInTheDocument();
  });
});