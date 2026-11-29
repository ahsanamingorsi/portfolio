import type { SkillGroup } from './types';

/** Only technologies supported by project history. No ratings or percentages. */
export const skillGroups: SkillGroup[] = [
  { category: 'Frontend', icon: 'layout', items: ['HTML', 'CSS', 'JavaScript', 'Angular'] },
  { category: 'Backend', icon: 'server', items: ['C#', 'ASP.NET MVC', 'ASP.NET Core Web API', 'Entity Framework Core'] },
  { category: 'Database', icon: 'database', items: ['SQL Server'] },
  {
    category: 'Architecture and Tools', icon: 'wrench',
    items: ['Clean Architecture', 'REST APIs', 'Git', 'GitHub', 'Visual Studio', 'VS Code'],
  },
];
