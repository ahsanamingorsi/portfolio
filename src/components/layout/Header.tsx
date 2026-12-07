import { useEffect, useState } from 'react';
import { sections } from '../../data/navigation';
import { personal } from '../../data/personal';
import { socialLinks } from '../../data/social-links';
import { useActiveSection } from '../../hooks/useActiveSection';
import type { ThemePref } from '../../hooks/useTheme';
import { asset } from '../../lib/site';
import { Link, useRouter } from '../../lib/router';
import { Dialog } from '../ui/Dialog';
import { Icon } from '../ui/Icon';
import { Logo } from '../ui/Logo';

// Nested blocks are skipped so their parent stays highlighted.
const sectionIds = sections.filter((s) => !('nested' in s)).map((s) => s.id);
const links = sections.filter((s) => s.nav);
const themeIcon = { dark: 'moon', light: 'sun', auto: 'contrast' } as const;
const nextThemeLabel = { dark: 'light', light: 'auto', auto: 'dark' } as const;

interface Props { themePref: ThemePref; onCycleTheme: () => void; onOpenPalette: () => void }

export function Header({ themePref, onCycleTheme, onOpenPalette }: Props) {
  const { path, key } = useRouter();
  const onHome = path === '/';
  const active = useActiveSection(sectionIds, onHome);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const cv = asset(personal.cvPath);

  useEffect(() => setMenuOpen(false), [key]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const themeLabel = `Theme: ${themePref} (switch to ${nextThemeLabel[themePref]})`;
  const items = [
    { to: '/', label: 'Home', current: onHome && !active },
    ...links.map((s) => ({ to: `/#${s.id}`, label: s.label, current: active === s.id })),
  ];

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap header__row">
        <Link to="/" className="header__brand" aria-label={`${personal.name}, home`}>
          <Logo />
          <span className="header__name">{personal.name}</span>
        </Link>

        <nav className="header__nav" aria-label="Main">
          <ul>
            {items.map((item) => (
              <li key={item.to}>
                <Link to={item.to} aria-current={item.current ? 'true' : undefined}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__tools">
          <button className="icon-btn" onClick={onOpenPalette} aria-label="Search the site" title="Search (Ctrl K)" aria-keyshortcuts="Control+K Meta+K">
            <Icon name="search" />
          </button>
          <button className="icon-btn" onClick={onCycleTheme} aria-label={themeLabel} title={themeLabel}>
            <Icon name={themeIcon[themePref]} />
          </button>
          <a className="slant slant--solid slant--small header__cv" href={cv} target="_blank" rel="noopener">
            Resume <span className="sr-only">(PDF, opens in a new tab)</span>
          </a>
          <button className="icon-btn header__burger" onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-haspopup="dialog">
            <Icon name="menu" />
          </button>
        </div>
      </div>

      <Dialog open={menuOpen} onClose={() => setMenuOpen(false)} label="Menu" className="menu">
        <div className="menu__panel">
          <div className="menu__top">
            <Logo />
            <button className="icon-btn" onClick={() => setMenuOpen(false)} aria-label="Close menu" autoFocus><Icon name="x" /></button>
          </div>
          <nav aria-label="Mobile">
            <ul className="menu__list">
              {items.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} onClick={() => setMenuOpen(false)} aria-current={item.current ? 'true' : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a className="btn btn--primary" href={cv} target="_blank" rel="noopener">
            <Icon name="file" size={16} /> Resume (PDF)
          </a>
          <ul className="social-row">
            {socialLinks.map((s) => (
              <li key={s.id}><a className="icon-btn" href={s.url} target="_blank" rel="noopener me" aria-label={s.label}><Icon name={s.icon} /></a></li>
            ))}
          </ul>
        </div>
      </Dialog>
    </header>
  );
}
