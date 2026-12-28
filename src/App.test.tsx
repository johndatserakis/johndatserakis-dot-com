import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';

import { App } from 'src/App';
import { projects } from 'src/data/projects';

afterEach(cleanup);

const getProjectNames = () =>
  screen.getAllByRole('heading', { level: 3 }).map(({ textContent }) => textContent);

describe('projects', () => {
  it('have unique ids', () => {
    expect(new Set(projects.map(({ id }) => id)).size).toBe(projects.length);
  });

  it('are all listed', () => {
    render(<App />);

    expect(getProjectNames()).toEqual(projects.map(({ name }) => name));
  });

  it('link to every destination', () => {
    render(<App />);

    const hrefs = screen.getAllByRole('link').map((link) => link.getAttribute('href'));

    expect(hrefs).toEqual(
      expect.arrayContaining(projects.flatMap(({ links }) => links.map(({ href }) => href))),
    );
  });

  it('open their first link from the title', () => {
    render(<App />);

    const hrefs = screen
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.querySelector('a')?.getAttribute('href'));

    expect(hrefs).toEqual(projects.map(({ links }) => links[0].href));
  });

  it('can be filtered by kind and reset', async () => {
    render(<App />);

    await userEvent.click(screen.getByRole('button', { name: /^Talks and writing/ }));
    expect(getProjectNames()).toEqual(
      projects.filter(({ kind }) => kind === 'talk').map(({ name }) => name),
    );

    await userEvent.click(screen.getByRole('button', { name: /^All/ }));
    expect(getProjectNames()).toHaveLength(projects.length);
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

  it('toggles from the favorites list', async () => {
    render(<App />);

    await userEvent.click(screen.getByRole('button', { name: '1984' }));

    expect(screen.getByRole('status').textContent).toBe('Big Brother is watching you');
  });
});

describe('intro', () => {
  const queryIntro = () => screen.queryByText('This journal belongs to');
  const queryReplayButton = () => screen.queryByRole('button', { name: 'Replay the intro' });

  it('plays on load without a replay button', () => {
    render(<App />);

    expect(queryIntro()).not.toBeNull();
    expect(queryReplayButton()).toBeNull();
  });

  it('is skipped with a key press', async () => {
    render(<App />);

    await userEvent.keyboard('{Escape}');

    expect(queryIntro()).toBeNull();
  });

  it('can be replayed and skipped again', async () => {
    render(<App />);

    await userEvent.click(document.body);
    expect(queryIntro()).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Replay the intro' }));
    expect(queryIntro()).not.toBeNull();

    await userEvent.click(document.body);
    expect(queryIntro()).toBeNull();
  });
});
