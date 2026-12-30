import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App.jsx';

describe('Country filtering', () => {
  it('filters flags by country name', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByRole('searchbox'), 'Philippines');
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Philippines' })).toBeInTheDocument();
  });

  it('displays a message when no flags match', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByRole('searchbox'), 'xyz123');
    expect(screen.getByText('No matching flags found.')).toBeInTheDocument();
    expect(screen.queryAllByRole('article')).toHaveLength(0);
  });

  it('changes the displayed flag ratio', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByRole('searchbox'), ' Philippines');
    const flag = screen.getByRole('img', {
      name: 'Flag of Philippines'
    });

    expect(flag.getAttribute('src')).toContain('/2x1/');
    await user.click(screen.getByRole('button', { name: 'Square', exact: true }));
    expect(flag.getAttribute('src')).toContain('/square/');
  });

  it('filters flags by continent', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /continent/i }));
    await user.click(screen.getByRole('radio', { name: /^asia$/i }));
    const cards = screen.getAllByRole('article');
    expect(cards.length).toBeGreaterThan(0);
    cards.forEach(card => {
      expect(card).toHaveTextContent(/asia/i);
    });
  });

  it('closes the continent dropdown when pressing Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    const selector = screen.getByRole('button', { name: /continent/i });
    await user.click(selector);
    expect(selector).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    expect(selector).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes the continent dropdown when clicking outside', async () => {
    const user = userEvent.setup();
    render(<App />);

    const selector = screen.getByRole('button', { name: /continent/i });
    await user.click(selector);
    expect(selector).toHaveAttribute('aria-expanded', 'true');
    await user.click(screen.getByRole('searchbox'));
    expect(selector).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens and closes the mobile shape dropdown', async () => {
    const user = userEvent.setup();
    render(<App />);

    const button = screen.getByRole('button', {
      name: 'Flag shape'
    });

    expect(button).toHaveAttribute('aria-expanded', 'false');

    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');

    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('selects a shape from the mobile dropdown', async () => {
    const user = userEvent.setup();
    render(<App />);

    const button = screen.getByRole('button', {name: 'Flag shape'});
    await user.click(button);
    
    const square = screen.getByRole('radio', {name: 'Square',exact: true});
    await user.click(square);
    expect(square).toBeChecked();
    expect(button).toHaveTextContent('Square');
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });
});