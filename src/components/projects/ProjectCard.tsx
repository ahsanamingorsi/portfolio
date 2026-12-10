import { useState, type PointerEvent } from 'react';
import { projectPath, statusMeta } from '../../data/projects';
import type { ImageAsset, Project } from '../../data/types';
import { Link } from '../../lib/router';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';
import { Logo } from '../ui/Logo';
import { ProjectVisual } from './ProjectVisual';

export function StatusBadge({ project }: { project: Project }) {
  const s = statusMeta[project.status];
  return <span className={`badge badge--${s.tone}`}>{s.label}</span>;
}

interface Props {
  project: Project;
  /** Position in the list, shown as 01, 02… */
  index: number;
  /** The large first card. */
  feature?: boolean;
  /** Puts the screenshots on the right in every other row. */
  flip?: boolean;
}

const number = (i: number) => String(i + 1).padStart(2, '0');

function Top({ project, index }: Pick<Props, 'project' | 'index'>) {
  return (
    <div className="pc__top">
      <span className="pc__num" aria-hidden="true">{number(index)}</span>
      <StatusBadge project={project} />
    </div>
  );
}

function Details({ project, highlights }: { project: Project; highlights?: string[] }) {
  return (
    <>
      <p className="pc__summary">{project.summary}</p>
      <p className="pc__problem"><strong>Problem solved</strong>{project.caseStudy.problem}</p>
      {highlights && (
        <ul className="pc__points" aria-label="Key features">
          {highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
      )}
      <ul className="pc__stack" aria-label="Technology stack">
        {project.stack.map((t) => <li key={t}>{t}</li>)}
      </ul>
      <div className="pc__actions">
        <Link to={projectPath(project.slug)} className="slant slant--solid slant--small" aria-label={`View details of ${project.title}`}>
          Details <Icon name="arrowRight" size={14} />
        </Link>
        {project.liveUrl && (
          <a className="text-link" href={project.liveUrl} target="_blank" rel="noopener" aria-label={`${project.liveLabel ?? 'Live demo'}: ${project.title}`}>
            {project.liveLabel ?? 'Live demo'} <Icon name="arrowUpRight" size={14} />
          </a>
        )}
        {project.repoUrl ? (
          <a className="text-link" href={project.repoUrl} target="_blank" rel="noopener" aria-label={`${project.title} repository on GitHub`}>
            <Icon name="github" size={14} /> GitHub
          </a>
        ) : (
          <span className="pc__norepo">No public repository</span>
        )}
      </div>
    </>
  );
}

function Title({ project }: { project: Project }) {
  return <h3 className="pc__title"><Link to={projectPath(project.slug)}>{project.title}</Link></h3>;
}

/** The windows lean towards a mouse pointer. */
function lean(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - box.left) / box.width - 0.5) * 9}deg`);
  e.currentTarget.style.setProperty('--rx', `${(0.5 - (e.clientY - box.top) / box.height) * 7}deg`);
}
function settle(e: PointerEvent<HTMLDivElement>) {
  e.currentTarget.style.removeProperty('--rx');
  e.currentTarget.style.removeProperty('--ry');
}

function Window({ image, place }: { image: ImageAsset; place: 'back' | 'front' }) {
  return (
    <span className={`pc__win pc__win--${place}`}>
      <span className="pc__winbar"><i /><i /><i /></span>
      {/* The key gives each screenshot a fresh <img>, which fades in. */}
      <Img key={image.original} image={image} alt="" sizes="(max-width: 860px) 80vw, 520px" />
    </span>
  );
}

/** Screenshots standing as app windows, with buttons to bring one to the front. */
function Stage({ project }: { project: Project }) {
  const [shown, setShown] = useState(0);
  const shots = project.screenshots;
  const next = shots.length > 1 ? shots[(shown + 1) % shots.length] : undefined;
  return (
    <div className="pc__stage" onPointerMove={lean} onPointerLeave={settle}>
      <Link to={projectPath(project.slug)} className="pc__tilt" tabIndex={-1} aria-hidden="true">
        {next && <Window image={next} place="back" />}
        <Window image={shots[shown] ?? project.cover!} place="front" />
      </Link>
      {shots.length > 1 && (
        <div className="pc__shots" role="group" aria-label={`${project.title} screenshots`}>
          {shots.map((s, i) => (
            <button key={s.original} type="button" className="pc__shot" aria-pressed={shown === i} onClick={() => setShown(i)}>
              {project.shotLabels?.[i] ?? `Screen ${i + 1}`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Three shapes: the large first card, a row with app windows for projects with
 * screenshots, and a compact card for those without.
 */
export function ProjectCard({ project, index, feature, flip }: Props) {
  const cover = project.cover ?? project.screenshots[0];

  if (feature) {
    return (
      <article className="pc pc--feature">
        <Link to={projectPath(project.slug)} className="pc__media" tabIndex={-1} aria-hidden="true">
          {cover ? <Img image={cover} alt="" sizes="(max-width: 860px) 92vw, 760px" fallback={<ProjectVisual project={project} />} /> : <ProjectVisual project={project} />}
        </Link>
        <span className="pc__edge" aria-hidden="true" />
        <div className="pc__body">
          <Top project={project} index={index} />
          <Title project={project} />
          <Details project={project} />
        </div>
      </article>
    );
  }

  if (cover) {
    return (
      <article className={`pc pc--row ${flip ? 'pc--flip' : ''}`}>
        <Stage project={project} />
        <div className="pc__body">
          <Top project={project} index={index} />
          <Title project={project} />
          <Details project={project} />
        </div>
      </article>
    );
  }

  return (
    <article className="pc pc--mini">
      <div className="pc__body">
        <div className="pc__top pc__top--split">
          <span className="pc__mark" aria-hidden="true"><Logo height={28} /></span>
          <span className="pc__num" aria-hidden="true">{number(index)}</span>
        </div>
        <StatusBadge project={project} />
        <Title project={project} />
        <Details project={project} highlights={project.highlights} />
        <p className="pc__soon">Screenshot not added yet</p>
      </div>
    </article>
  );
}
