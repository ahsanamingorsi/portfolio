import { useEffect, useState, type CSSProperties } from 'react';
import { personal } from '../../data/personal';
import { socialLink } from '../../data/social-links';
import { Link } from '../../lib/router';
import { Icon } from '../ui/Icon';
import { IdentityLogo } from './IdentityLogo';

// The entrance plays once per visit, not each time the visitor comes back to the home page.
let introPlayed = false;

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties;

export function Hero() {
  const profiles = [socialLink('github'), socialLink('linkedin')];
  const { availability, headline } = personal;
  const [intro] = useState(() => !introPlayed);
  const [paused, setPaused] = useState(false);

  useEffect(() => { introPlayed = true; }, []);

  return (
    <section className={`hero ${intro ? 'is-intro' : ''} ${paused ? 'is-paused' : ''}`} id="top" aria-label="Introduction">
      <div className="hero__stage">
        <div className="hero__bands" aria-hidden="true"><div /></div>

        <div className="wrap hero__layout">
          <button type="button" className="hero__motion" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
            {paused ? 'Play motion' : 'Pause motion'}
          </button>

          <div className="hero__copy">
            {availability.show && (
              <p className={`availability hero__rise ${availability.open ? 'is-open' : ''}`} style={delay(0)}>
                <span className="availability__dot" aria-hidden="true" />{availability.label}
              </p>
            )}
            <p className="hero__name hero__rise" style={delay(80)}>{personal.name}</p>
            <h1 className="hero__headline">
              {headline.map((line, i) => (
                <span key={line} className="hero__line">
                  <span style={delay(150 + i * 110)}>{line}</span>{' '}
                </span>
              ))}
            </h1>
            <p className="hero__intro hero__rise" style={delay(520)}>{personal.intro}</p>

            <div className="hero__cta hero__rise" style={delay(620)}>
              <Link to="/#projects" className="slant slant--solid">See my work <Icon name="arrowRight" size={16} /></Link>
              <Link to="/#contact" className="slant">Let’s talk</Link>
              <ul className="hero__profiles">
                {profiles.map((s) => (
                  <li key={s.id}>
                    <a className="icon-btn" href={s.url} target="_blank" rel="noopener me" aria-label={s.label} title={s.label}>
                      <Icon name={s.icon} size={20} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <IdentityLogo paused={paused} />
        </div>
      </div>

      <div className="wrap hero__foot">
        <ul className="hero__tech" aria-label="Technologies I work with">
          {personal.heroTech.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </section>
  );
}
