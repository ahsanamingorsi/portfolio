import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { creatorAccounts, creatorVideos, followerTotal, platformCount } from '../../data/creator';
import { INQUIRY_EVENT } from '../../lib/contact';
import { useReveal } from '../../lib/useReveal';
import { PlatformIcon } from './PlatformIcon';

const format = (n: number) => n.toLocaleString('en-US');

/** The total counts up the first time it is scrolled to. */
function Total() {
  const ref = useRef<HTMLElement>(null);
  const [value, setValue] = useState(followerTotal);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(Math.max((now - start) / 1400, 0), 1);
        setValue(Math.round(followerTotal * (1 - (1 - p) ** 3)));
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <p className="crt__total">
      <strong ref={ref} aria-label={`${format(followerTotal)} or more`}>{format(value)}+</strong>
      <span>followers across {platformCount} platforms</span>
    </p>
  );
}

export function Creator() {
  const head = useReveal<HTMLDivElement>();
  const [playing, setPlaying] = useState<string | null>(null);

  const askForContent = () => window.dispatchEvent(new CustomEvent(INQUIRY_EVENT, { detail: 'content' }));

  return (
    <section id="creator" className="section section--base" aria-labelledby="creator-title">
      <div className="wrap">
        <div className="crt__top" ref={head}>
          <header className="section__head">
            <p className="section__path" aria-hidden="true" data-rise>/creator</p>
            <h2 id="creator-title" className="section__title" data-rise>I also make content</h2>
            <p className="section__lead" data-rise>Short videos about coding, building things and growing a little every day.</p>
          </header>
          <Total />
        </div>

        {/* One video plays at a time, on this page. */}
        <ul className="crt__shorts">
          {creatorVideos.map((v) => (
            <li key={v.id} className={`short ${playing === v.id ? 'is-playing' : ''}`}>
              {playing === v.id ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
                  title={v.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen
                />
              ) : (
                <button type="button" onClick={() => setPlaying(v.id)} aria-label={`Play video: ${v.title}`}>
                  <img
                    src={`https://i.ytimg.com/vi/${v.id}/oardefault.jpg`} alt="" loading="lazy" width={270} height={480}
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`; }}
                  />
                  <span className="short__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z" /></svg></span>
                  <span className="short__text"><small>{v.tag}</small>{v.title}</span>
                </button>
              )}
            </li>
          ))}
        </ul>

        <ul className="crt__accounts">
          {creatorAccounts.map((a) => (
            <li key={a.platform}>
              <a className={`acc acc--${a.platform}`} style={{ '--c': a.colour } as CSSProperties} href={a.url} target="_blank" rel="noopener me">
                <span className="acc__icon"><PlatformIcon platform={a.platform} /></span>
                <span className="acc__name"><b>{a.label}</b><small>{a.handle}</small></span>
                <span className="acc__foot">
                  <strong>
                    {a.followers === null ? 'Add' : format(a.followers)}
                    <span>{a.followers === null ? `on ${a.label}` : 'followers'}</span>
                  </strong>
                  <em aria-hidden="true">{a.followers === null ? 'Add' : 'Follow'} ↗</em>
                </span>
              </a>
            </li>
          ))}
          <li>
            <a className="acc acc--work" href="#contact" onClick={askForContent}>
              <b>Want to make something together?</b>
              <span className="acc__foot"><small>Content and video</small><em>Work with me →</em></span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
