import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App.jsx';

describe('Pagination', () => {
  it('updates pagination when the viewport changes', async () => {
    const user = userEvent.setup();
    const originalWidth = window.innerWidth;

    try {
      window.innerWidth = 320;
      render(<App />);

      expect(screen.getAllByRole('article')).toHaveLength(10);
      await user.click(screen.getByRole('button', { name: 'Page 2' }));

      window.innerWidth = 1536;
      fireEvent(window, new Event('resize'));

      expect(screen.getAllByRole('article')).toHaveLength(30);
      expect(
        screen.getByRole('button', { name: 'Page 1' })
      ).toHaveAttribute('aria-current', 'page');
    } finally {
      window.innerWidth = originalWidth;
    }
  });

  it('starts on the first page', () => {
    render(<App />);

    expect(screen.getByRole('button', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page');
  });

  it('displays different flags when changing pages', async () => {
    const user = userEvent.setup();
    render(<App />);

    const firstFlag = screen.getAllByRole('article')[0].textContent;
    await user.click(screen.getByRole('button', { name: 'Page 2' }));
    const nextFlag = screen.getAllByRole('article')[0].textContent;
    expect(nextFlag).not.toBe(firstFlag);
    expect(screen.getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
  });

  it('disables previous navigation on the first page', () => {
    render(<App />);

    expect(screen.getByRole('button', { name: /previous/i })).toBeDisabled();
  });

  it('resets pagination when searching', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Page 2' }));
    await user.type(screen.getByRole('searchbox'), 'Philippines');
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Philippines' })).toBeInTheDocument();
  });

  it('resets pagination when changing flag ratio', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Page 2' }));
    await user.click(screen.getByRole('button', { name: 'Square', exact: true }));
    expect(screen.getByRole('button', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page');
  });

  it('navigates using previous and next buttons', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /next/i }));
    expect(screen.getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
    await user.click(screen.getByRole('button', { name: /previous/i }));
    expect(screen.getByRole('button', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page');
  });

  it('disables next navigation on the last page', async () => {
    const user = userEvent.setup();
    render(<App />);

    const pages = screen.getAllByRole('button', { name: /^Page \d+$/ });
    await user.click(pages.at(-1));
    expect(screen.getByRole('button', { name: /next/i })).toBeDisabled();
  });

  it.each([
    [768, 15],
    [1280, 25]
  ])('displays the correct flag count at %ipx', (width, count) => {
    const originalWidth = window.innerWidth;

    try {
      window.innerWidth = width;
      render(<App />);

      expect(screen.getAllByRole('article')).toHaveLength(count);
    } finally {
      window.innerWidth = originalWidth;
    }
  });

  it('preserves pagination when the column count stays the same', async () => {
    const user = userEvent.setup();
    const originalWidth = window.innerWidth;

    try {
      window.innerWidth = 1024;
      render(<App />);

      const pageTwo = screen.getByRole('button', {name: 'Page 2'});
      await user.click(pageTwo);
      expect(pageTwo).toHaveAttribute('aria-current', 'page');
      window.innerWidth = 1100;
      fireEvent(window, new Event('resize'));
      expect(screen.getAllByRole('article')).toHaveLength(20);
      expect(pageTwo).toHaveAttribute('aria-current', 'page');
    } finally {
      window.innerWidth = originalWidth;
    }
  });
});