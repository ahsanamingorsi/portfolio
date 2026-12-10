import { useCallback, useEffect, useRef, useState } from 'react';
import mark from '../../data/logo-mark.json';
import { personal } from '../../data/personal';

const SHOW_FOR = 2400;
const LEAVE_FOR = 900;

/*
 * Greeting shown once per visit, on the home page. The inline script in
 * index.html decides before first paint by setting data-welcome="show" on
 * <html>, so the page never flashes first. Without that attribute this stays hidden.
 */
export function Welcome() {
  const [gone, setGone] = useState(false);
  const timer = useRef(0);

  const leave = useCallback(() => {
    const root = document.documentElement;
    if (root.dataset.welcome !== 'show') return;
    window.clearTimeout(timer.current);
    root.dataset.welcome = 'leave';
    timer.current = window.setTimeout(() => {
      delete root.dataset.welcome;
      setGone(true);
    }, LEAVE_FOR);
  }, []);

  useEffect(() => {
    if (document.documentElement.dataset.welcome !== 'show') {
      setGone(true);
      return;
    }
    timer.current = window.setTimeout(leave, SHOW_FOR);
    const onKey = (e: KeyboardEvent) => {
      if (['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); leave(); }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer.current);
      window.removeEventListener('keydown', onKey);
    };
  }, [leave]);

  if (gone) return null;
  return (
    <div className="welcome" role="status" onClick={leave}>
      <svg viewBox={`0 0 ${mark.width} ${mark.height}`} aria-hidden="true">
        <path d={mark.path} pathLength="1" />
      </svg>
      <p className="welcome__hi">Welcome</p>
      <p className="welcome__who">to {personal.name}’s portfolio</p>
      <div className="welcome__load" aria-hidden="true"><i /></div>
      <p className="welcome__skip">Tap anywhere to skip</p>
    </div>
  );
}
