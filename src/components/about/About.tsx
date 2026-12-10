import { personal } from '../../data/personal';
import { useReveal } from '../../lib/useReveal';
import { Img } from '../ui/Img';
import { Section } from '../ui/Section';

export function About() {
  const { about, availability, education, name } = personal;
  const ref = useReveal<HTMLDivElement>();
  // The data lists the newest first; the timeline reads from the oldest.
  const timeline = [...education].reverse();

  return (
    <Section id="about" title="Student, developer and founder" tone="raised">
      <div ref={ref}>
        <div className="about">
          <div className="about__photo" data-rise>
            <figure><Img image={about.image} sizes="(max-width: 860px) 90vw, 400px" /></figure>
            <span className="about__caption" aria-hidden="true">{name}</span>
          </div>

          <div className="bio" data-rise>
            <h3 className="bio__hello">{about.greeting}<span aria-hidden="true">.</span></h3>
            <p className="bio__intro">{about.intro}</p>
            <ul className="bio__story">
              {about.points.map((p) => (
                <li key={p.strong}>{p.before}<strong>{p.strong}</strong>{p.after}</li>
              ))}
            </ul>
            <footer>
              {availability.show && (
                <p className={`bio__open ${availability.open ? '' : 'is-closed'}`}><i aria-hidden="true" />{availability.label}</p>
              )}
              <p className="bio__speak">I speak <strong>Urdu</strong> and <strong>English</strong></p>
            </footer>
          </div>
        </div>

        <h3 className="edu__title">Education</h3>
        <ol className="edu" data-rise>
          {timeline.map((e, i) => {
            const now = i === timeline.length - 1;
            return (
              <li key={e.title} className={now ? 'is-now' : undefined}>
                <p className="edu__period">{e.period}{now && <span>Now</span>}</p>
                <h4>{e.title}</h4>
                <p className="edu__place">{e.organisation}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
