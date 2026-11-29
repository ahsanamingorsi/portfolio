import { projectPath, statusMeta } from '../../data/projects';
import type { Project } from '../../data/types';
import { Link } from '../../lib/router';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';
import { ProjectVisual } from './ProjectVisual';

export function StatusBadge({ project }: { project: Project }) {
  const s = statusMeta[project.status];
  return <span className={`badge badge--${s.tone}`}>{s.label}</span>;
}

export function ProjectCard({ project, feature }: { project: Project; feature?: boolean }) {
  const cover = project.cover ?? project.screenshots[0];
  const visual = <ProjectVisual project={project} />;
  const path = projectPath(project.slug);
  return (
    <article className={`pcard ${feature ? 'pcard--feature' : ''}`}>
      <Link to={path} className="pcard__media" tabIndex={-1} aria-hidden="true">
        {cover ? <Img image={cover} alt="" sizes={feature ? '(max-width: 860px) 92vw, 640px' : '(max-width: 700px) 92vw, 560px'} fallback={visual} /> : visual}
      </Link>
      <div className="pcard__body">
        <div className="pcard__head">
          <h3 className="pcard__title"><Link to={path}>{project.title}</Link></h3>
          <StatusBadge project={project} />
        </div>
        <p className="pcard__summary">{project.summary}</p>
        <p className="pcard__problem"><strong>Problem solved</strong>{project.caseStudy.problem}</p>
        <ul className="tags" aria-label="Technology stack">
          {project.stack.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="pcard__actions">
          <Link to={path} className="btn btn--small btn--primary" aria-label={`View details of ${project.title}`}>
            Details <Icon name="arrowRight" size={14} />
          </Link>
          {project.liveUrl && (
            <a className="btn btn--small" href={project.liveUrl} target="_blank" rel="noopener" aria-label={`${project.liveLabel ?? 'Live demo'}: ${project.title}`}>
              {project.liveLabel ?? 'Live demo'} <Icon name="arrowUpRight" size={14} />
            </a>
          )}
          {project.repoUrl ? (
            <a className="btn btn--small" href={project.repoUrl} target="_blank" rel="noopener" aria-label={`${project.title} repository on GitHub`}>
              <Icon name="github" size={14} /> GitHub
            </a>
          ) : (
            <span className="pcard__norepo">No public repository</span>
          )}
        </div>
      </div>
    </article>
  );
}
