import { images } from './images';
import type { EducationEntry } from './types';

export const personal = {
  name: 'Ahsan Amin Gorsi',
  /** Professional label used in the hero and footer. */
  role: 'Software Developer | Founder | BSCS Student',
  headline: 'Building software that solves real problems.',
  intro:
    'I’m a Computer Science student, software developer and founder of Acadivo. I enjoy turning ideas into useful digital products and building applications using modern web technologies.',
  siteUrl: 'https://ahsanamingorsi.com',
  email: 'ahsanamingorsi@gmail.com',
  whatsappUrl: 'https://wa.me/923495473628',
  location: 'Kotli, AJK',
  cvPath: 'source/Resume/Ahsan Amin - Resume.pdf',
  cvFileName: 'Ahsan Amin - Resume.pdf',

  /**
   * Availability indicator in the hero. Edit by hand.
   * Set `show: false` to hide it, `open: false` to show a muted "not available" dot.
   */
  availability: {
    show: true,
    open: true,
    label: 'Open to internships and collaborations',
  },

  heroTech: ['C#', 'ASP.NET Core', 'ASP.NET MVC', 'SQL Server', 'Angular', 'JavaScript', 'Git'],

  about: {
    image: images.galaPortrait,
    story: [
      'I am a Computer Science student from Kotli, AJK, and I enjoy software development most when it turns an idea into something people can actually use.',
      'Most of my work is built with .NET and web technologies: C#, ASP.NET MVC, ASP.NET Core Web API, Entity Framework Core and SQL Server on the back end, with HTML, CSS, JavaScript and Angular on the front end.',
      'I like building products. Life OS, my planner for Windows and Android, is released on GitHub, AskPaperGen helps teachers format exam papers in the browser, and Monivo, a money manager for Android, is in development.',
      'As an independent developer and founder, I started Acadivo in 2025: a platform for students and teachers to share study resources. I plan the product, design the interface and write the code. It is still an MVP in development.',
    ],
    facts: [
      { label: 'Based in', value: 'Kotli, AJK' },
      { label: 'Building', value: 'Acadivo' },
      { label: 'Main stack', value: 'C#, .NET, SQL Server' },
      { label: 'Languages', value: 'Urdu, English' },
    ],
  },

  education: [
    { period: '2023–2027', title: 'BS Computer Science', organisation: 'University of Kotli, AJK' },
    { period: '2021–2023', title: 'Intermediate in Computer Science', organisation: 'Allama Iqbal College Seri' },
    { period: '2019–2021', title: 'Matric in Science', organisation: 'Allama Iqbal College Seri' },
  ] satisfies EducationEntry[],
} as const;
