import type { ReactNode } from 'react';
import { useReveal } from '../../lib/useReveal';

interface Props {
  id: string;
  title: string;
  lead?: string;
  /** Alternate background band. */
  tone?: 'base' | 'raised';
  children: ReactNode;
}

/**
 * Page section with a consistent header. The small path label is the
 * section's real anchor, the same one the search palette jumps to.
 */
export function Section({ id, title, lead, tone = 'base', children }: Props) {
  const head = useReveal<HTMLElement>();
  return (
    <section id={id} className={`section section--${tone}`} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <header className="section__head" ref={head}>
          <p className="section__path" aria-hidden="true" data-rise>/{id}</p>
          <h2 id={`${id}-title`} className="section__title" data-rise>{title}</h2>
          {lead && <p className="section__lead" data-rise>{lead}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
