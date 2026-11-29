import type { ReactNode } from 'react';

interface Props { id: string; title: string; lead?: string; children: ReactNode }

/** A block inside a Section that keeps its own anchor. */
export function SubSection({ id, title, lead, children }: Props) {
  return (
    <div id={id} className="subsection" role="region" aria-labelledby={`${id}-title`}>
      <header className="subsection__head">
        <h3 id={`${id}-title`} className="subsection__title">{title}</h3>
        {lead && <p className="subsection__lead">{lead}</p>}
      </header>
      {children}
    </div>
  );
}
