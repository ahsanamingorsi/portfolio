import { useEffect, useRef } from 'react';
import type { ExperienceEntry } from '../../data/types';
import { useReveal } from '../../lib/useReveal';
import { Icon } from '../ui/Icon';

/** Vertical timeline whose line fills as you scroll. Entries keep the order of the data file. */
export function Timeline({ entries, label }: { entries: ExperienceEntry[]; label: string }) {
  const box = useReveal<HTMLDivElement>();
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const update = () => {
      const el = box.current;
      if (!el || !fill.current) return;
      const r = el.getBoundingClientRect();
      const done = reduce ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.7 - r.top) / r.height));
      fill.current.style.scale = `1 ${done}`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [box, entries]);

  return (
    <div className="xp" ref={box}>
      <span className="xp__fill" ref={fill} aria-hidden="true" />
      <ol className="xp__list" aria-label={label}>
        {entries.map((e) => {
          const [from, to] = e.period.split(' – ');
          const current = to === 'present';
          const main = current && e.kind === 'Founder';
          return (
            <li key={e.period + e.title} className={`job ${main ? 'job--main' : ''}`} data-rise="">
              <p className="job__year">
                {from}
                {current && <small><span className="sr-only"> </span>to now</small>}
              </p>
              <div className="job__top">
                <span className="job__kind">{e.kind}</span>
                {main && <span className="job__live"><i aria-hidden="true" />Current</span>}
              </div>
              <h3>{e.title}</h3>
              {e.organisation !== e.kind && <p className="job__org">{e.organisation}</p>}
              <p className="job__summary">{e.summary}</p>
              {e.points && <ul className="job__points">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>}
              {e.link && (
                <a className="text-link job__link" href={e.link.url} target="_blank" rel="noopener">
                  <Icon name="github" size={15} /> {e.link.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
