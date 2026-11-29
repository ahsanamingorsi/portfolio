import type { ReactNode } from 'react';

interface Props {
  id: string;
  title: string;
  lead?: string;
  /** Alternate background band, or a solid band of the brand blue. */
  tone?: 'base' | 'raised' | 'brand';
  children: ReactNode;
}

/**
 * Page section with a consistent header. The small path label is the
 * section's real anchor, the same one the search palette jumps to.
 */
export function Section({ id, title, lead, tone = 'base', children }: Props) {
  return (
    <section id={id} className={`section section--${tone}`} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <header className="section__head">
          <p className="section__path" aria-hidden="true">/{id}</p>
          <h2 id={`${id}-title`} className="section__title">{title}</h2>
          {lead && <p className="section__lead">{lead}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
