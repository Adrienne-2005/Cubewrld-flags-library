import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FlagCard from '../components/Flag-cards.jsx';

const flag = {
  id: 'philippines',
  name: 'Philippines',
  svg: '/flags/philippines.svg',
  ratio: '2x1',
  type: 'country',
  continent: 'asia'
};

describe('FlagCard interactions', () => {
  it('provides the correct download link', () => {
    render(<FlagCard {...flag} />);

    const download = screen.getByRole('link', {
      name: 'Download Philippines flag'
    });

    expect(download).toHaveAttribute('href', flag.svg);
    expect(download).toHaveAttribute('download', 'philippines.svg');
  });

  it('copies the correct flag code and clears feedback', async () => {
    const user = userEvent.setup();
    render(<FlagCard {...flag} />);

    await user.click(screen.getByRole('button', { name: 'Copy Philippines flag HTML' }));
    expect(await navigator.clipboard.readText()).toBe('<flag className="long philippines" />');
    expect(screen.getByRole('status')).toHaveTextContent('Copied!');
    await waitFor(() => {
      expect(screen.getByRole('status')).toBeEmptyDOMElement();
    }, { timeout: 3000 });
  });

  it('handles clipboard write failures', async () => {
    const user = userEvent.setup();
    const clipboard = vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(new Error('Clipboard unavailable'));
    const error = vi.spyOn(console, 'error').mockImplementation(() => { });

    try {
      render(<FlagCard {...flag} />);
      await user.click(screen.getByRole('button', {
        name: 'Copy Philippines flag HTML'
      }));

      expect(clipboard).toHaveBeenCalled();
      expect(error).toHaveBeenCalled();
      expect(screen.getByRole('status')).toBeEmptyDOMElement();
    } finally {
      clipboard.mockRestore();
      error.mockRestore();
    }
  });

  it.each([
    ['3x2', 'rect'],
    ['square', 'square'],
    ['circle', 'circle']
  ])('copies the correct flag code for %s', async (ratio, shape) => {
    const user = userEvent.setup();

    render(<FlagCard {...flag} ratio={ratio} />);
    await user.click(screen.getByRole('button', {name: 'Copy Philippines flag HTML'}));
    expect(await navigator.clipboard.readText()).toBe(`<flag className="${shape} philippines" />`);
  });
});