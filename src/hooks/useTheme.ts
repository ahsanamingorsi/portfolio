import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { themeSweep } from '../lib/themeSweep';

export type ThemePref = 'dark' | 'light' | 'auto';
type Applied = 'dark' | 'light';
const KEY = 'aag:theme';
const order: ThemePref[] = ['dark', 'light', 'auto'];

const systemPrefersLight = () => window.matchMedia('(prefers-color-scheme: light)').matches;

const readPref = (): ThemePref => {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'dark' || saved === 'light' || saved === 'auto') return saved;
  } catch { /* private mode */ }
  return 'auto';
};

const resolve = (pref: ThemePref): Applied => (pref === 'auto' ? (systemPrefersLight() ? 'light' : 'dark') : pref);

const apply = (pref: ThemePref) => {
  const theme = resolve(pref);
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0B1220' : '#F8FAFC');
};

/**
 * Dark, light or auto (follows the OS). The resolved theme is applied before
 * first paint by the inline script in index.html. The stored choice is read
 * after mount so pre-rendered HTML and the first client render match.
 */
export function useTheme() {
  const [pref, setPref] = useState<ThemePref | null>(null);

  useEffect(() => setPref(readPref()), []);

  useEffect(() => {
    if (!pref) return;
    try { localStorage.setItem(KEY, pref); } catch { /* private mode */ }
    apply(pref);
    if (pref !== 'auto') return;
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = () => apply('auto');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [pref]);

  const cycle = useCallback(() => {
    const next = order[(order.indexOf(pref ?? 'auto') + 1) % order.length];
    const change = () => {
      flushSync(() => setPref(next));
      apply(next);
    };
    // Nothing to sweep when the colours stay the same, such as dark to auto on a dark system.
    if (resolve(next) === document.documentElement.dataset.theme) change();
    else themeSweep(change);
  }, [pref]);
  return { pref: pref ?? 'auto', cycle };
}
