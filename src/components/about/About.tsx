import { personal } from '../../data/personal';
import { Img } from '../ui/Img';
import { Section } from '../ui/Section';

export function About() {
  const { about, education } = personal;
  return (
    <Section id="about" title="Student, developer and founder" tone="raised">
      <div className="about">
        <div className="about__media">
          <Img image={about.image} sizes="(max-width: 860px) 90vw, 360px" />
        </div>
        <div className="about__body">
          <div className="about__story">
            {about.story.map((p) => <p key={p}>{p}</p>)}
          </div>
          <dl className="facts">
            {about.facts.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
          <h3 className="subhead">Education</h3>
          <ol className="education">
            {education.map((e) => (
              <li key={e.title}>
                <p className="education__period">{e.period}</p>
                <div>
                  <h4>{e.title}</h4>
                  <p>{e.organisation}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
