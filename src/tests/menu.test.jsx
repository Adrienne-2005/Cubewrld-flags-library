import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Menu from '../components/Menu.jsx';

describe('Menu interactions', () => {
  it('closes the drawer when clicking the overlay', async () => {
    const user = userEvent.setup();
    const { container } = render(<Menu />);
    const menu = screen.getByRole('button', { name: /open menu/i });

    await user.click(menu);
    const overlay = container.querySelector('div[aria-hidden="true"]');

    expect(overlay).not.toBeNull();
    await user.click(overlay);
    expect(menu).toHaveAttribute('aria-expanded', 'false');
    expect(menu).toHaveFocus();
  });

  it('restores body scrolling when the drawer closes', async () => {
    const user = userEvent.setup();
    render(<Menu />);

    const previousOverflow = document.body.style.overflow;
    await user.click(screen.getByRole('button', { name: /open menu/i }));

    expect(document.body.style.overflow).toBe('hidden');
    await user.keyboard('{Escape}');
    expect(document.body.style.overflow).toBe(previousOverflow);
  });

  it('starts with the drawer closed', () => {
    render(<Menu />);

    const menu = screen.getByRole('button', {
      name: /open menu/i
    });
    expect(menu).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens and closes the drawer', async () => {
    const user = userEvent.setup();
    render(<Menu />);

    const menu = screen.getByRole('button', { name: /open menu/i });
    await user.click(menu);
    expect(menu).toHaveAttribute('aria-expanded', 'true');
    await user.click(screen.getByRole('button', { name: /close menu/i }));

    expect(menu).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes the drawer when pressing Escape', async () => {
    const user = userEvent.setup();
    render(<Menu />);

    const menu = screen.getByRole('button', { name: /open menu/i });
    await user.click(menu);
    await user.keyboard('{Escape}');
    expect(menu).toHaveAttribute('aria-expanded', 'false');
    expect(menu).toHaveFocus();
  });

  it('keeps the drawer open when pressing an unrelated key', async () => {
    const user = userEvent.setup();
    render(<Menu />);

    const menu = screen.getByRole('button', { name: /open menu/i });
    await user.click(menu);

    const closeButton = screen.getByRole('button', { name: /close menu/i });
    expect(closeButton).toHaveFocus();
    await user.keyboard('a');
    expect(menu).toHaveAttribute('aria-expanded', 'true');
    expect(closeButton).toHaveFocus();
  });

  it('traps keyboard focus inside the drawer', async () => {
    const user = userEvent.setup();

    Element.prototype.checkVisibility = vi.fn(function () {
      return !this.closest('details:not([open]) > div');
    });

    try {
      const { container } = render(<Menu />);
      await user.click(screen.getByRole('button', {name: /open menu/i}));

      const closeButton = screen.getByRole('button', {name: /close menu/i});
      const summary = container.querySelector('#menu-drawer summary');
      expect(summary).not.toBeNull();
      expect(closeButton).toHaveFocus();
      fireEvent.keyDown(closeButton, {
        key: 'Tab',
        shiftKey: true
      });

      expect(summary).toHaveFocus();
      fireEvent.keyDown(summary, {
        key: 'Tab',
        shiftKey: false
      });

      expect(closeButton).toHaveFocus();
    } finally {
      delete Element.prototype.checkVisibility;
    }
  });
});