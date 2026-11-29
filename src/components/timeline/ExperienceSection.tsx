import { experience } from '../../data/experience';
import { Resume } from '../resume/Resume';
import { Section } from '../ui/Section';
import { Timeline } from './Timeline';

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience" lead="Product building, design work, events and academic projects.">
      <div className="journey">
        <Timeline entries={experience} label="Experience, ongoing roles first" />
        <Resume />
      </div>
    </Section>
  );
}
