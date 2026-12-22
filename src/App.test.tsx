import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';

import { App } from 'src/App';
import { getArtwork } from 'src/components/ItemArt/ItemArt';
import { projects } from 'src/data/projects';

afterEach(cleanup);

const getSlots = () =>
  within(screen.getByRole('region', { name: 'Attaché case' }))
    .getAllByRole('listitem')
    .filter((item) => item.querySelector('button'));

describe('projects', () => {
  it('have unique ids', () => {
    expect(new Set(projects.map(({ id }) => id)).size).toBe(projects.length);
  });

  it.each(projects)('has artwork for $name', ({ item }) => {
    expect(getArtwork(item.name)).toBeTruthy();
  });
});

describe('inventory', () => {
  it('shows every project', () => {
    render(<App />);

    expect(getSlots()).toHaveLength(projects.length);
  });

  it('filters by kind', async () => {
    render(<App />);

    await userEvent.click(screen.getByRole('button', { name: /^Talks and writing/ }));

    expect(getSlots()).toHaveLength(projects.filter(({ kind }) => kind === 'talk').length);
  });

  it('examines a project and returns focus to it on Escape', async () => {
    render(<App />);
    const slot = screen.getByRole('button', { name: /Find the State/ });

    await userEvent.click(slot);

    const panel = screen.getByRole('complementary', { name: 'Find the State' });
    expect(document.activeElement).toBe(panel);
    expect(within(panel).getAllByRole('link')).toHaveLength(3);

    await userEvent.keyboard('{Escape}');

    expect(document.activeElement).toBe(slot);
  });
});

describe('1984 mode', () => {
  it('toggles when the year is typed', async () => {
    render(<App />);

    await userEvent.keyboard('1984');
    expect(document.documentElement.dataset.mode).toBe('1984');

    await userEvent.keyboard('1984');
    expect(document.documentElement.dataset.mode).toBeUndefined();
  });

  it('toggles from the bookshelf', async () => {
    render(<App />);

    await userEvent.click(screen.getByRole('button', { name: '1984' }));

    expect(screen.getByRole('status').textContent).toBe('Big Brother is watching you');
  });
});
