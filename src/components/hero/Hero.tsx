import { images } from '../../data/images';
import { personal } from '../../data/personal';
import { socialLink } from '../../data/social-links';
import { Link } from '../../lib/router';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';

export function Hero() {
  const profiles = [socialLink('github'), socialLink('linkedin')];
  const { availability } = personal;

  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="hero__bg" aria-hidden="true" />

      <div className="wrap hero__layout">
        <div className="hero__copy">
          {availability.show && (
            <p className={`availability ${availability.open ? 'is-open' : ''}`}>
              <span className="availability__dot" aria-hidden="true" />{availability.label}
            </p>
          )}
          <p className="hero__name">{personal.name}</p>
          <p className="hero__role">{personal.role}</p>
          <h1 className="hero__headline">{personal.headline}</h1>
          <p className="hero__intro">{personal.intro}</p>

          <div className="hero__cta">
            <Link to="/#projects" className="btn btn--primary">View My Projects <Icon name="arrowRight" size={16} /></Link>
            <Link to="/#contact" className="btn">Get In Touch</Link>
          </div>

          <ul className="hero__profiles">
            {profiles.map((s) => (
              <li key={s.id}>
                <a className="text-link" href={s.url} target="_blank" rel="noopener me">
                  <Icon name={s.icon} size={18} /> {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            <Img image={images.profile} sizes="(max-width: 739px) 80vw, 400px" eager />
          </div>
          {/* A static snippet: decoration only, nothing here pretends to run. */}
          <pre className="hero__code" aria-hidden="true">
            <code>
              <span className="tok-k">class</span> <span className="tok-t">Developer</span>{'\n'}
              {'{\n'}
              {'    '}<span className="tok-k">string</span> Stack    = <span className="tok-s">"C# / .NET"</span>;{'\n'}
              {'    '}<span className="tok-k">string</span> Building = <span className="tok-s">"Acadivo"</span>;{'\n'}
              {'}'}
            </code>
          </pre>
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
