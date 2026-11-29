import { education, experience } from '../../data/experience';
import { Resume } from '../resume/Resume';
import { Section } from '../ui/Section';
import { Timeline } from './Timeline';

/** Work and study in one list, newest start year first. */
const journey = [...experience, ...education].sort((a, b) => parseInt(b.period, 10) - parseInt(a.period, 10));

export function ExperienceSection() {
  return (
    <Section id="experience" title="My journey" lead="Experience and education in one timeline, with the CV beside it.">
      <div className="journey">
        <Timeline entries={journey} label="Experience and education, newest first" />
        <Resume />
      </div>
    </Section>
  );
}
