import { useEffect, useState } from 'react';
import { personal } from '../../data/personal';
import { socialLinks } from '../../data/social-links';
import { Icon } from '../ui/Icon';
import { Logo } from '../ui/Logo';

export function Footer() {
  // Starts with the build year (matches the pre-rendered HTML), then follows the clock.
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <div className="footer__id">
          <Logo height={36} />
          <div>
            <p className="footer__name">{personal.name}</p>
            <p className="footer__role">{personal.role}</p>
          </div>
        </div>
        <ul className="social-row">
          {socialLinks.map((s) => (
            <li key={s.id}><a className="icon-btn" href={s.url} target="_blank" rel="noopener me" aria-label={s.label}><Icon name={s.icon} /></a></li>
          ))}
        </ul>
      </div>
      <div className="wrap footer__base">
        <p>© {year} {personal.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
