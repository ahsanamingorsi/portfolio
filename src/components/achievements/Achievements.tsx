import { useState } from 'react';
import { achievements } from '../../data/achievements';
import { useReveal } from '../../lib/useReveal';
import { Icon } from '../ui/Icon';
import { Lightbox } from '../ui/Lightbox';
import { Section } from '../ui/Section';

const pictured = achievements.filter((a) => a.images?.length);
const listed = achievements.filter((a) => !a.images?.length);

// One viewer for every photo, in card order.
const photos = pictured.flatMap((a) =>
  a.images!.map((image) => ({ id: a.id, image, caption: [a.title, a.issuer, a.year].filter(Boolean).join(', ') })),
);

export function Achievements() {
  const [open, setOpen] = useState<number | null>(null);
  const box = useReveal<HTMLDivElement>();

  return (
    <Section id="achievements" title="Achievements" lead="An award, certificates and courses.">
      <div ref={box}>
        <ul className="awards">
          {pictured.map((a) => (
            <li key={a.id} className={`award ${a.kind === 'Award' ? 'award--prize' : ''}`} data-rise="">
              <span className="award__medal" aria-hidden="true">
                {a.kind === 'Award' ? <Trophy /> : <Icon name="award" size={28} />}
              </span>
              <p className="award__meta">{[a.kind, a.year].filter(Boolean).join(' · ')}</p>
              <h3>{a.title}</h3>
              {a.issuer && <p className="award__issuer">{a.issuer}</p>}
              {a.description && <p className="award__desc">{a.description}</p>}
              <div className="award__actions">
                <button type="button" className="award__see" onClick={() => setOpen(photos.findIndex((p) => p.id === a.id))}>
                  {a.images!.length > 1 ? 'View photos' : 'View photo'}<span className="sr-only">: {a.title}</span>
                </button>
                {a.verifyUrl && (
                  <a className="text-link" href={a.verifyUrl} target="_blank" rel="noopener">Verify <Icon name="arrowUpRight" size={14} /></a>
                )}
              </div>
            </li>
          ))}
        </ul>
        {listed.length > 0 && (
          <ul className="courses">
            {listed.map((a) => (
              <li key={a.id}>
                <div>
                  <h3>{a.title}</h3>
                  <p>{[a.kind, a.issuer, a.year].filter(Boolean).join(' · ')}</p>
                  {a.verifyUrl && (
                    <a className="text-link" href={a.verifyUrl} target="_blank" rel="noopener">Verify <Icon name="arrowUpRight" size={14} /></a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      <Lightbox items={photos} index={open} onIndex={setOpen} />
    </Section>
  );
}

function Trophy() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4c0 4 2 5 4 5M16 6h4c0 4-2 5-4 5M12 14v4M8 21h8M9 18h6" />
    </svg>
  );
}
