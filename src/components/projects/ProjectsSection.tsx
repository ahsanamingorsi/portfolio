import { useEffect, useMemo, useRef, useState } from 'react';
import { projectCategories, projects, statusMeta } from '../../data/projects';
import type { Project, ProjectCategory } from '../../data/types';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import { ProjectCard } from './ProjectCard';
import { ProjectFilters } from './ProjectFilters';

type Filter = 'All' | ProjectCategory;
type Sort = 'featured' | 'name' | 'status';

const hasShot = (p: Project) => Boolean(p.cover ?? p.screenshots[0]);

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('featured');
  const grid = useRef<HTMLDivElement>(null);

  // Categories with at least one project.
  const used = useMemo(() => projectCategories.filter((c) => projects.some((p) => p.categories.includes(c))), []);
  const counts = useMemo(() => {
    const c: Partial<Record<Filter, number>> = { All: projects.length };
    for (const cat of used) c[cat] = projects.filter((p) => p.categories.includes(cat)).length;
    return c;
  }, [used]);

  const pristine = filter === 'All' && !query && sort === 'featured';

  const visible = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const list = projects.filter((p) => {
      if (filter !== 'All' && !p.categories.includes(filter)) return false;
      const hay = [p.title, p.summary, ...p.stack, ...p.categories, statusMeta[p.status].label].join(' ').toLowerCase();
      return words.every((w) => hay.includes(w));
    });
    const by: Record<Sort, (a: Project, b: Project) => number> = {
      // In the default view, projects with screenshots come first so the compact cards sit together.
      featured: (a, b) => (pristine ? Number(hasShot(b)) - Number(hasShot(a)) : 0) || a.order - b.order,
      name: (a, b) => a.title.localeCompare(b.title),
      status: (a, b) => statusMeta[a.status].rank - statusMeta[b.status].rank || a.order - b.order,
    };
    return [...list].sort(by[sort]);
  }, [filter, query, sort, pristine]);

  // Cards below the screen wait, then rise in as they are scrolled to.
  useEffect(() => {
    if (!grid.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        (e.target as HTMLElement).dataset.reveal = 'in';
        io.unobserve(e.target);
      }
    }, { threshold: 0.1 });
    for (const card of Array.from(grid.current.children) as HTMLElement[]) {
      if (card.dataset.reveal === 'in') continue;
      if (card.getBoundingClientRect().top < window.innerHeight) continue;
      card.dataset.reveal = 'wait';
      io.observe(card);
    }
    return () => io.disconnect();
  }, [visible]);

  const reset = () => { setFilter('All'); setQuery(''); setSort('featured'); };

  let rows = 0;

  return (
    <Section id="projects" title="Projects" lead="Products and tools I have built or am building. Each one shows the stage it is really at.">
      <div className="toolbar toolbar--projects">
        <ProjectFilters options={['All', ...used]} value={filter} onChange={setFilter} counts={counts} />
        <div className="toolbar__right">
          <label className="field field--search">
            <span className="sr-only">Search projects</span>
            <Icon name="search" size={16} />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects" />
          </label>
          <label className="field field--select">
            <span className="sr-only">Sort projects</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="featured">Sort: featured</option>
              <option value="name">Sort: name A to Z</option>
              <option value="status">Sort: status</option>
            </select>
          </label>
        </div>
      </div>

      <p className="sr-only" role="status">{visible.length} of {projects.length} projects shown</p>

      {visible.length ? (
        <div className="pgrid" ref={grid}>
          {visible.map((p, i) => {
            const feature = pristine && i === 0;
            const flip = !feature && hasShot(p) && rows++ % 2 === 1;
            return <ProjectCard key={p.slug} project={p} index={i} feature={feature} flip={flip} />;
          })}
        </div>
      ) : (
        <div className="empty">
          <p>No projects match {query ? `“${query}”` : 'that filter'}.</p>
          <button className="btn" onClick={reset}>Clear search and filters</button>
        </div>
      )}
    </Section>
  );
}
