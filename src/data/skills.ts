import type { SkillGroup } from './types';

/**
 * Only technologies supported by project history. No ratings or percentages.
 * `projects` holds the slugs of the projects that use the skill; leave it empty
 * for everyday tools that no single project proves.
 */
export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend', icon: 'layout',
    items: [
      { name: 'HTML', projects: ['askpapergen'] },
      { name: 'CSS', projects: ['askpapergen'] },
      { name: 'JavaScript', projects: ['askpapergen'] },
      { name: 'Angular', projects: [] },
      { name: '.NET MAUI', projects: ['lifeos', 'monivo'] },
      { name: 'Blazor Hybrid', projects: ['lifeos'] },
    ],
  },
  {
    category: 'Backend', icon: 'server',
    items: [
      { name: 'C#', projects: ['lifeos', 'monivo', 'flixsan'] },
      { name: 'ASP.NET MVC', projects: ['flixsan'] },
      { name: 'ASP.NET Core Web API', projects: [] },
      { name: 'Entity Framework Core', projects: ['flixsan'] },
    ],
  },
  {
    category: 'Database', icon: 'database',
    items: [
      { name: 'SQL Server', projects: ['flixsan'] },
      { name: 'SQLite', projects: ['lifeos', 'monivo'] },
    ],
  },
  {
    category: 'Architecture and Tools', icon: 'wrench',
    items: [
      { name: 'Clean Architecture', projects: ['monivo'] },
      { name: 'REST APIs', projects: [] },
      { name: 'Git', projects: ['lifeos', 'askpapergen', 'flixsan'] },
      { name: 'GitHub', projects: ['lifeos', 'askpapergen', 'flixsan'] },
      { name: 'Visual Studio', projects: [] },
      { name: 'VS Code', projects: [] },
    ],
  },
];
