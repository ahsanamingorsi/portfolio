import { images } from './images';
import type { ExperienceEntry } from './types';

/** Ongoing roles first, then events and projects from newest to oldest. */
export const experience: ExperienceEntry[] = [
  {
    kind: 'Founder',
    period: '2025 – present',
    title: 'Founder and Developer',
    organisation: 'Resomity',
    summary: 'Building an educational platform for sharing study resources.',
    points: [
      'Built the first version with ASP.NET MVC and C#.',
      'Implemented user profiles, file management and a points system.',
      'Now developing the MVP with Angular, ASP.NET Core Web API and SQL Server.',
    ],
  },
  {
    kind: 'Design',
    period: '2024 – present',
    title: 'Graphic Designer',
    organisation: 'SOCTECH Society, University of Kotli',
    summary: 'Posters, social media graphics and event visuals for university technology events such as EIC 25.',
    points: ['Worked with event teams to create visual content.'],
    image: images.eicGraphicsTeam,
  },
  {
    kind: 'Design',
    period: '2026',
    title: 'Graphics and creative design',
    organisation: 'Entrepreneurial Gala 2026',
    summary: 'Contributed graphics and creative design work to the event.',
  },
  {
    kind: 'Event',
    period: '2026',
    title: 'NaSCon 2026 hackathon',
    organisation: 'NaSCon 2026',
    summary: 'Took part in the hackathon, representing the University of Kotli.',
  },
  {
    kind: 'Academic project',
    period: '2026',
    title: 'Mini Operating System Resource Monitor',
    organisation: 'Academic project',
    summary:
      'A C# WinForms desktop simulator showing how an operating system manages CPU, memory and I/O resources and process states.',
    link: { label: 'View code', url: 'https://github.com/ahsanamingorsi/MiniOSResourceMonitor' },
  },
  {
    kind: 'Event',
    period: '2024',
    title: 'Media team member',
    organisation: '2nd Startup and Entrepreneurship Conference (SEC 2024)',
    summary: 'Part of the media team for the conference.',
    image: images.secMediaTeam,
  },
];
