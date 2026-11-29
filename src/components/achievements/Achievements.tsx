import { useMemo, useState } from 'react';
import { achievements } from '../../data/achievements';
import type { AchievementKind, IconName } from '../../data/types';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';
import { Lightbox } from '../ui/Lightbox';
import { Section } from '../ui/Section';

const kindIcon: Record<AchievementKind, IconName> = { Award: 'award', Certificate: 'file', Course: 'graduation' };

export function Achievements() {
  const [open, setOpen] = useState<number | null>(null);
  // One viewer for every photo, in card order.
  const items = useMemo(() => achievements.flatMap((a) =>
    (a.images ?? []).map((image) => ({ image, caption: [a.title, a.issuer, a.year].filter(Boolean).join(', ') })),
  ), []);
  const firstIndex = (id: string) => {
    let n = 0;
    for (const a of achievements) { if (a.id === id) return n; n += a.images?.length ?? 0; }
    return 0;
  };

  const pictured = achievements.filter((a) => a.images?.length);
  const listed = achievements.filter((a) => !a.images?.length);

  const meta = (a: (typeof achievements)[number]) => (
    <>
      <p className="acard__kind"><Icon name={kindIcon[a.kind]} size={14} /> {a.kind}{a.year && <span>{a.year}</span>}</p>
      <h3>{a.title}</h3>
      {a.issuer && <p className="acard__issuer">{a.issuer}</p>}
      {a.description && <p>{a.description}</p>}
      {a.verifyUrl && (
        <a className="text-link" href={a.verifyUrl} target="_blank" rel="noopener">Verify <Icon name="arrowUpRight" size={14} /></a>
      )}
    </>
  );

  return (
    <Section id="achievements" title="Achievements and certifications" lead="An award, certificates and courses. Select a photo to see it full size." tone="raised">
      <ul className="agrid">
        {pictured.map((a) => (
          <li key={a.id} className="acard">
            <button className="acard__media" onClick={() => setOpen(firstIndex(a.id))} aria-label={`View photos: ${a.title}`}>
              <Img image={a.images![0]} alt="" sizes="(max-width: 700px) 92vw, 540px" />
              <span className="acard__zoom" aria-hidden="true">
                <Icon name="eye" size={16} />{a.images!.length > 1 && ` ${a.images!.length}`}
              </span>
            </button>
            <div className="acard__body">{meta(a)}</div>
          </li>
        ))}
      </ul>
      {listed.length > 0 && (
        <ul className="alist">
          {listed.map((a) => <li key={a.id}>{meta(a)}</li>)}
        </ul>
      )}
      <Lightbox items={items} index={open} onIndex={setOpen} />
    </Section>
  );
}
