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
      { name: 'Angular', projects: ['resomity'] },
      { name: '.NET MAUI', projects: ['lifeos', 'monivo'] },
      { name: 'Blazor Hybrid', projects: ['lifeos'] },
    ],
  },
  {
    category: 'Backend', icon: 'server',
    items: [
      { name: 'C#', projects: ['resomity', 'lifeos', 'monivo', 'flixsan'] },
      { name: 'ASP.NET MVC', projects: ['resomity', 'flixsan'] },
      { name: 'ASP.NET Core Web API', projects: ['resomity'] },
      { name: 'Entity Framework Core', projects: ['flixsan'] },
    ],
  },
  {
    category: 'Database', icon: 'database',
    items: [
      { name: 'SQL Server', projects: ['resomity', 'flixsan'] },
      { name: 'SQLite', projects: ['lifeos', 'monivo'] },
    ],
  },
  {
    category: 'Architecture and Tools', icon: 'wrench',
    items: [
      { name: 'Clean Architecture', projects: ['monivo'] },
      { name: 'REST APIs', projects: ['resomity'] },
      { name: 'Git', projects: ['lifeos', 'askpapergen', 'flixsan'] },
      { name: 'GitHub', projects: ['lifeos', 'askpapergen', 'flixsan'] },
      { name: 'Visual Studio', projects: [] },
      { name: 'VS Code', projects: [] },
    ],
  },
];
