import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('Authentic Vedic Concepts Explorer — Integration Flows', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/');
    window.scrollTo = vi.fn();
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      headers: new Headers({ 'content-type': 'text/html' }),
    });
  });

  it('Blue Pill: renders Home hero, steps through words, and opens full concept dossier', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Home opens on māyā (माया) with refined plate caption
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('माया');
    expect(screen.getByText(/Craftsmanship and form-making skill/i)).toBeInTheDocument();
    expect(screen.getByText(/Start here/i)).toBeInTheDocument();

    // Step next to karman
    await user.click(screen.getByRole('button', { name: /Next word/i }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('कर्मन्');

    // Open karman dossier
    await user.click(screen.getByRole('button', { name: /Read full dossier/i }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('karman');
    expect(screen.getByText(/Say it plainly/i)).toBeInTheDocument();
    expect(screen.getByText(/How we got here/i)).toBeInTheDocument();
    expect(screen.getByText(/Audio for this word is not available yet/i)).toBeInTheDocument();
  });

  it('Blue Pill: toggles Skeptic mode via top bar icon and shows/dismisses banner', async () => {
    const user = userEvent.setup();
    render(<App />);

    const skepticBtn = screen.getByRole('button', { name: /Skeptic mode: Off/i });
    await user.click(skepticBtn);

    expect(screen.getByRole('status')).toHaveTextContent(
      'Skeptic mode shows how sure we are about each claim.',
    );
    expect(screen.getByRole('button', { name: /Skeptic mode: On/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await user.click(screen.getByRole('button', { name: /Dismiss/i }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('Blue Pill & Red Pill: Search normalizes diacritics ("atman" -> "ātman") and displays empty state on no matches', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Open search/i }));
    const dialog = screen.getByRole('dialog');
    const input = within(dialog).getByRole('searchbox');

    // Blue Pill: ASCII search finds ātman
    await user.type(input, 'atman');
    expect(within(dialog).getByText('ātman')).toBeInTheDocument();

    // Red Pill: Nonsense query renders explicit empty state
    await user.clear(input);
    await user.type(input, 'zzzznotavedicterm');
    expect(
      within(dialog).getByText('No matching concepts or glossary entries found.'),
    ).toBeInTheDocument();

    await user.click(within(dialog).getByRole('button', { name: /Close search/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('Blue Pill: Concept Explorer filters categories, switches to List view, and opens ṛta', async () => {
    const user = userEvent.setup();
    render(<App />);

    const primaryNav = screen.getByRole('navigation', { name: 'Primary navigation' });
    await user.click(within(primaryNav).getByRole('link', { name: 'Concepts' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Concept explorer');

    const categoryGroup = screen.getByRole('group', { name: 'Filter concepts by category' });
    // Merged bar exposes unified Ethics filter + companion themes such as Ritual
    expect(screen.getAllByRole('button', { name: 'Ethics' })).toHaveLength(1);
    expect(within(categoryGroup).getByRole('button', { name: 'Ritual' })).toBeInTheDocument();

    await user.click(within(categoryGroup).getByRole('button', { name: 'Ethics' }));
    await user.click(screen.getByRole('button', { name: 'Catalogue list' }));

    const rtaButton = screen.getByRole('button', { name: /ऋत/i });
    await user.click(rtaButton);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('ṛta');
    // Toggle verse strip to Devanagari only
    const devanagariBtn = screen.getByRole('button', { name: 'Devanagari' });
    await user.click(devanagariBtn);
    expect(devanagariBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByText(/Rigveda 1\.1\.8/).length).toBeGreaterThanOrEqual(1);
  });

  it('Red Pill: Unknown concept slug falls back cleanly without crashing', () => {
    window.history.pushState({}, '', '/concepts/does-not-exist');
    render(<App />);
    // Gracefully falls back to first concept (ṛta) rather than throwing
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('ṛta');
  });

  it('Blue Pill: Top nav omits Paths link while Concept Explorer links companion words to Glossary', async () => {
    const user = userEvent.setup();
    render(<App />);

    const primaryNav = screen.getByRole('navigation', { name: 'Primary navigation' });
    expect(within(primaryNav).queryByRole('link', { name: 'Paths' })).not.toBeInTheDocument();

    await user.click(within(primaryNav).getByRole('link', { name: 'Concepts' }));
    await user.click(screen.getByRole('button', { name: 'agni' }));

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Glossary');
    expect(screen.getByText('Agni')).toBeInTheDocument();
  });

  it('Blue Pill: Glossary separates loaded English words and filters cleanly', async () => {
    const user = userEvent.setup();
    render(<App />);

    const primaryNav = screen.getByRole('navigation', { name: 'Primary navigation' });
    await user.click(within(primaryNav).getByRole('link', { name: 'Glossary' }));
    expect(
      screen.getByRole('heading', { name: 'English words that carry hidden philosophy' }),
    ).toBeInTheDocument();

    const filterInput = screen.getByRole('searchbox', { name: /Filter glossary terms/i });
    await user.type(filterInput, 'nonexistentword');
    expect(screen.getByText(/No glossary entries match/i)).toBeInTheDocument();
  });
});
