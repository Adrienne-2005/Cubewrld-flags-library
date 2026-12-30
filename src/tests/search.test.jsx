import { describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import SearchBar from '../components/Search-bar.jsx';
import { render, screen, fireEvent } from '@testing-library/react';

describe('SearchBar', () => {
  it('displays the search input', () => {
    render(<SearchBar search="" setSearch={vi.fn()} />);
    expect(
      screen.getByRole('searchbox')
    ).toBeInTheDocument();
  });

  it('responds to user input', async () => {
    const setSearch = vi.fn();
    const user = userEvent.setup();

    render(<SearchBar search="" setSearch={setSearch} />);
    await user.type(screen.getByRole('searchbox'), 'a');
    expect(setSearch).toHaveBeenCalledWith('a');
  });

  it('prevents default form submission', () => {
    render(<SearchBar search="" setSearch={vi.fn()} />);
    const form = screen.getByRole('searchbox').closest('form');

    expect(fireEvent.submit(form)).toBe(false);
  });
});