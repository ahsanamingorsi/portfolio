import { useState } from 'react';
import { skillGroups } from '../../data/skills';
import type { SkillCategory } from '../../data/types';
import { FilterChips } from '../ui/Chips';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';

type Filter = 'All' | SkillCategory;
const options: Filter[] = ['All', ...skillGroups.map((g) => g.category)];

export function Skills() {
  const [filter, setFilter] = useState<Filter>('All');
  const groups = skillGroups.filter((g) => filter === 'All' || g.category === filter);

  return (
    <Section id="skills" title="Skills" lead="The technologies I build with, grouped by where they sit in a project." tone="raised">
      <div className="toolbar">
        <FilterChips label="Skill category" options={options} value={filter} onChange={setFilter} />
      </div>
      <p className="sr-only" role="status">{groups.reduce((n, g) => n + g.items.length, 0)} skills shown</p>
      <div className="skills">
        {groups.map((g) => (
          <div className="skills__row" key={g.category}>
            <h3><Icon name={g.icon} size={18} /> {g.category}</h3>
            <ul>{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
