import { useState } from 'react';
import { projectPath } from '../../data/projects';
import type { Project, Showcase } from '../../data/types';
import { Link } from '../../lib/router';
import { lean, settle } from '../../lib/tilt';
import { useLaunch } from '../../lib/useLaunch';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';

const paths = {
  file: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5',
  book: 'M12 6c-2-1.5-5-2-9-1v13c4-1 7-.5 9 1 2-1.5 5-2 9-1V5c-4-1-7-.5-9 1zm0 0v13',
  users: 'M5 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M18 15a6 6 0 0 1 4 6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 21h16',
  slides: 'M3 4h18v11H3zM8 21l4-6 4 6',
  cap: 'm2 9 10-5 10 5-10 5zM6 12v5c3 2.5 9 2.5 12 0v-5',
};

function Glyph({ name }: { name: keyof typeof paths }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>
  );
}

const chipIcons = ['file', 'slides', 'cap'] as const;

/** Days, hours, minutes and seconds left. Shows dashes until the browser takes over. */
function Countdown({ left, title }: { left: number | null; title: string }) {
  const seconds = left === null ? null : Math.floor(left / 1000);
  const parts: [string, number | null][] = [
    ['Days', seconds === null ? null : Math.floor(seconds / 86400)],
    ['Hours', seconds === null ? null : Math.floor(seconds / 3600) % 24],
    ['Minutes', seconds === null ? null : Math.floor(seconds / 60) % 60],
    ['Seconds', seconds === null ? null : seconds % 60],
  ];
  return (
    <div className="rs__count" role="timer" aria-label={`Time until ${title} launches`}>
      {parts.map(([label, value]) => (
        <span key={label}><b>{value === null ? '--' : String(value).padStart(2, '0')}</b>{label}</span>
      ))}
    </div>
  );
}

/** A large card in the project's own colours: a laptop and a phone screen beside the details. */
export function ShowcaseCard({ project, showcase }: { project: Project; showcase: Showcase }) {
  const [shown, setShown] = useState(0);
  const screen = project.screenshots[shown]!;
  const phone = showcase.phones[shown]!;
  const { left, launched } = useLaunch(project.launch?.at);
  const [mainTag, ...stageTags] = showcase.tags;
  const tags = launched ? ['Now live'] : stageTags;

  return (
    <article className="pc rs">
      <div className="rs__info">
        <div className="rs__tags">
          <span className="rs__tag rs__tag--main">{mainTag}</span>
          {tags.map((t) => <span key={t} className="rs__tag">{t}</span>)}
        </div>
        <h3 className="pc__title rs__title"><Link to={projectPath(project.slug)}>{project.title}</Link></h3>
        <p className="rs__motto">{showcase.motto.map((w) => <span key={w}>{w}</span>)}</p>
        <p className="rs__summary">{project.summary}</p>
        {project.launch && !launched && <Countdown left={left} title={project.title} />}
        <ul className="rs__features" aria-label="Key features">
          {showcase.features.map((f) => <li key={f.label}><i><Glyph name={f.icon} /></i>{f.label}</li>)}
        </ul>
        {project.stack.length > 0 && (
          <ul className="rs__stack" aria-label="Technology stack">
            {project.stack.map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}
        <div className="rs__actions">
          <Link to={projectPath(project.slug)} className="rs__cta">
            Explore {project.title} <Icon name="arrowRight" size={15} />
          </Link>
          {project.liveUrl && (
            <a className="rs__visit" href={project.liveUrl} target="_blank" rel="noopener">
              {project.liveLabel ?? 'Live demo'} <Icon name="arrowUpRight" size={15} />
            </a>
          )}
          {project.repoUrl && <a className="rs__link" href={project.repoUrl} target="_blank" rel="noopener">GitHub</a>}
          <span className="rs__note">{launched ? 'Now live' : showcase.note}</span>
        </div>
      </div>

      <div className="rs__stage" onPointerMove={lean} onPointerLeave={settle}>
        <div className="rs__scene" aria-hidden="true">
          <div className="rs__browser">
            <span className="rs__bar"><i /><i /><i /><span>{project.title}</span></span>
            {/* The key gives each screenshot a fresh <img>, which fades in. */}
            <Img key={screen.original} image={screen} alt="" sizes="(max-width: 900px) 90vw, 700px" />
          </div>
          <div className="rs__phone">
            <Img key={phone.original} image={phone} alt="" sizes="180px" />
          </div>
          {showcase.chips.map((chip, i) => (
            <span key={chip} className={`rs__chip rs__chip--${i + 1}`}><i><Glyph name={chipIcons[i]!} /></i>{chip}</span>
          ))}
        </div>
        <div className="rs__tabs" role="group" aria-label={`${project.title} screenshots`}>
          {project.screenshots.map((s, i) => (
            <button key={s.original} type="button" className="rs__tab" aria-pressed={shown === i} onClick={() => setShown(i)}>
              {project.shotLabels?.[i] ?? `Screen ${i + 1}`}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}
