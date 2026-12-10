import { useState } from 'react';
import { experience } from '../../data/experience';
import type { ExperienceKind } from '../../data/types';
import { ProjectFilters } from '../projects/ProjectFilters';
import { Resume } from '../resume/Resume';
import { Section } from '../ui/Section';
import { Timeline } from './Timeline';

const filters = ['All', 'Founder', 'Design', 'Events', 'Projects'] as const;
type Filter = (typeof filters)[number];

const kindOf: Record<Exclude<Filter, 'All'>, ExperienceKind> = {
  Founder: 'Founder', Design: 'Design', Events: 'Event', Projects: 'Academic project',
};

export function ExperienceSection() {
  const [filter, setFilter] = useState<Filter>('All');
  const shown = filter === 'All' ? experience : experience.filter((e) => e.kind === kindOf[filter]);

  return (
    <Section id="experience" title="Experience" lead="What I am building now, and the teams and events I have worked with.">
      <ProjectFilters options={filters} value={filter} onChange={setFilter} label="Experience type" />
      <div className="journey">
        <Timeline entries={shown} label="Experience, ongoing roles first" />
        <Resume />
      </div>
    </Section>
  );
}
