import { useMemo, useState } from 'react';
import type { ExperienceEntry, ExperienceKind, IconName } from '../../data/types';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';
import { Lightbox } from '../ui/Lightbox';

const kindIcon: Record<ExperienceKind, IconName> = {
  Founder: 'rocket', Design: 'palette', Event: 'camera', 'Academic project': 'graduation',
};

/** Vertical timeline. Entries keep the order of the data file. */
export function Timeline({ entries, label }: { entries: ExperienceEntry[]; label: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const withImage = useMemo(() => entries.filter((e) => e.image), [entries]);
  const items = useMemo(() => withImage.map((e) => ({ image: e.image!, caption: `${e.title}. ${e.organisation}` })), [withImage]);

  return (
    <>
      <ol className="timeline" aria-label={label}>
        {entries.map((e) => (
          <li key={e.period + e.title} className="timeline__item">
            <p className="timeline__period">
              {e.period}
              <span className="badge badge--neutral"><Icon name={kindIcon[e.kind]} size={12} />{e.kind}</span>
            </p>
            <h3>{e.title}</h3>
            <p className="timeline__org">{e.organisation}</p>
            <p>{e.summary}</p>
            {e.points && <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>}
            {e.link && (
              <a className="text-link timeline__link" href={e.link.url} target="_blank" rel="noopener">
                <Icon name="github" size={15} /> {e.link.label}
              </a>
            )}
            {e.image && (
              <button className="timeline__photo" onClick={() => setOpen(withImage.indexOf(e))} aria-label={`View image: ${e.image.alt}`}>
                <Img image={e.image} alt="" sizes="200px" />
              </button>
            )}
          </li>
        ))}
      </ol>
      <Lightbox items={items} index={open} onIndex={setOpen} />
    </>
  );
}
