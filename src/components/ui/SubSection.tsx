import type { ReactNode } from 'react';

interface Props { id: string; title: string; lead?: string; aside?: ReactNode; children: ReactNode }

/** A block inside a Section that keeps its own anchor, so old links still land on it. */
export function SubSection({ id, title, lead, aside, children }: Props) {
  return (
    <div id={id} className="subsection" role="region" aria-labelledby={`${id}-title`}>
      <header className="subsection__head">
        <div>
          <h3 id={`${id}-title`} className="subsection__title">{title}</h3>
          {lead && <p className="subsection__lead">{lead}</p>}
        </div>
        {aside}
      </header>
      {children}
    </div>
  );
}
