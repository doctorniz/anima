import { afterEach, describe, expect, it } from 'vitest';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { App, TABS } from './App';

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render(): HTMLDivElement {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root?.render(<App />));
  return container;
}

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
  window.localStorage.clear();
});

describe('App navigation', () => {
  it('shows all five sections as tabs, starting on Today', () => {
    const el = render();
    const labels = Array.from(el.querySelectorAll('nav button')).map((b) => b.textContent);
    expect(labels).toEqual(TABS.map((t) => t.label));
    expect(el.querySelector('#today-heading')?.textContent).toBe('Today');
  });

  it('switches to the Practice section when its tab is clicked', () => {
    const el = render();
    const practice = Array.from(el.querySelectorAll('nav button')).find((b) => b.textContent === 'Practice') as HTMLButtonElement;
    act(() => practice.click());
    expect(el.querySelector('#practice-heading')?.textContent).toBe('Practice');
    expect(practice.getAttribute('aria-current')).toBe('page');
  });

  it('labels Talk as planned, not built', () => {
    const el = render();
    const talk = Array.from(el.querySelectorAll('nav button')).find((b) => b.textContent === 'Talk') as HTMLButtonElement;
    act(() => talk.click());
    expect(el.textContent).toContain('Planned: not yet built');
  });
});
