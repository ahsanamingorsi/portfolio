import type { TimelineEntry } from '../../data/types';
import { Icon } from '../ui/Icon';

/** Vertical timeline. Entries are listed newest first. */
export function Timeline({ entries, label }: { entries: TimelineEntry[]; label: string }) {
  return (
    <ol className="timeline" aria-label={label}>
      {entries.map((e) => (
        <li key={e.period + e.title} className="timeline__item">
          <p className="timeline__period">
            {e.period}
            <span className="badge badge--neutral">
              <Icon name={e.kind === 'education' ? 'graduation' : 'briefcase'} size={12} />
              {e.kind === 'education' ? 'Education' : 'Experience'}
            </span>
          </p>
          <h3>{e.title}</h3>
          <p className="timeline__org">{e.organisation}</p>
          <p>{e.summary}</p>
          {e.points && <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>}
        </li>
      ))}
    </ol>
  );
}
