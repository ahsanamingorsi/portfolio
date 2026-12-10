import { useState } from 'react';
import { projectPath, projects } from '../../data/projects';
import { skillGroups } from '../../data/skills';
import type { Skill, SkillCategory } from '../../data/types';
import { Link } from '../../lib/router';
import { useReveal } from '../../lib/useReveal';
import { ProjectFilters } from '../projects/ProjectFilters';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';
import { Section } from '../ui/Section';

type Filter = 'All' | SkillCategory;
const options: Filter[] = ['All', ...skillGroups.map((g) => g.category)];
const allSkills = skillGroups.flatMap((g) => g.items);

export function Skills() {
  const [filter, setFilter] = useState<Filter>('All');
  const [picked, setPicked] = useState<Skill>(() => allSkills.find((s) => s.name === 'C#') ?? allSkills[0]!);
  const ref = useReveal<HTMLDivElement>();

  const used = picked.projects.flatMap((slug) => projects.find((p) => p.slug === slug) ?? []);

  const choose = (next: Filter) => {
    setFilter(next);
    const group = skillGroups.find((g) => g.category === next);
    if (group) setPicked(group.items[0]!);
  };

  return (
    <Section id="skills" title="Skills" lead="Tap a skill to see which of my projects use it." tone="raised">
      <div ref={ref}>
        <div className="toolbar">
          <ProjectFilters label="Skill category" options={options} value={filter} onChange={choose} />
        </div>

        <div className="skills">
          {skillGroups.map((g) => (
            <div key={g.category} className={`sgroup ${filter !== 'All' && filter !== g.category ? 'is-dim' : ''}`} data-rise>
              <div className="sgroup__head">
                <span className="sgroup__icon" aria-hidden="true"><Icon name={g.icon} size={22} /></span>
                <h3>{g.category}<small>{g.items.length} {g.items.length === 1 ? 'skill' : 'skills'}</small></h3>
              </div>
              <ul>
                {g.items.map((s) => (
                  <li key={s.name}>
                    <button type="button" className="skill" aria-pressed={picked.name === s.name} onClick={() => setPicked(s)}>
                      {s.name}
                      {s.projects.length > 0 && (
                        <b><span aria-hidden="true">{s.projects.length}</span><span className="sr-only">, used in {s.projects.length} {s.projects.length === 1 ? 'project' : 'projects'}</span></b>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="proof">
          <p aria-live="polite">
            {picked.name}
            <small>{used.length ? `Used in ${used.length} ${used.length === 1 ? 'project' : 'projects'}` : 'An everyday tool in my work'}</small>
          </p>
          {used.length > 0 && (
            <ul className="proof__list">
              {used.map((p) => {
                const cover = p.cover ?? p.screenshots[0];
                return (
                  // The key replays the entrance when another skill is picked.
                  <li key={`${picked.name}-${p.slug}`}>
                    <Link to={projectPath(p.slug)}>
                      <span className="proof__thumb" aria-hidden="true">
                        {cover ? <Img image={cover} alt="" sizes="60px" /> : p.title[0]}
                      </span>
                      {p.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </Section>
  );
}
