import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { sections } from '../../data/navigation';
import { personal } from '../../data/personal';
import { Link } from '../../lib/router';
import { useReveal } from '../../lib/useReveal';
import { Icon } from '../ui/Icon';
import { Logo } from '../ui/Logo';

const links = sections.filter((s) => s.nav);

export function Footer() {
  // Starts with the build year (matches the pre-rendered HTML), then follows the clock.
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => setYear(new Date().getFullYear()), []);
  const giant = useRef<HTMLParagraphElement>(null);
  const box = useReveal<HTMLDivElement>();

  // A blue light follows the pointer across the big name.
  const light = (e: PointerEvent) => {
    const el = giant.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  // The last word goes on its own line on a phone.
  const words = personal.name.split(' ');
  const last = words.pop();

  return (
    <footer className="footer" onPointerMove={light}>
      <div className="wrap" ref={box}>
        <p className="footer__giant" ref={giant} aria-hidden="true" data-rise>
          <span>{words.join(' ')}</span> <span>{last}</span>
        </p>
        <div className="footer__row" data-rise>
          <div className="footer__id">
            <Logo height={36} />
            <div>
              <p className="footer__name">{personal.name}</p>
              <p className="footer__role">{personal.role}</p>
            </div>
          </div>
          <nav aria-label="Footer">
            <ul className="footer__nav">
              {links.map((s) => <li key={s.id}><Link to={`/#${s.id}`}>{s.label}</Link></li>)}
            </ul>
          </nav>
        </div>
        <div className="footer__base" data-rise>
          <p>© {year} {personal.name}. All rights reserved.</p>
          <button type="button" className="footer__up" onClick={() => window.scrollTo({ top: 0 })}>
            Back to top <Icon name="arrowUp" size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
