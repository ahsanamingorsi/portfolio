import { images } from './images';
import type { Achievement } from './types';

/*
 * Add `images`, `year`, `issuer` or `verifyUrl` only when you can show them.
 * The card leaves out anything that is missing.
 */
export const achievements: Achievement[] = [
  {
    id: 'eic25-award',
    title: 'Best Management and Content Creation, EIC 25',
    issuer: 'University of Kotli AJK',
    year: '2025',
    kind: 'Award',
    description: 'Award from the Entrepreneurship Innovation Conference 2025.',
    images: [images.eicAward, images.eicAwardStage],
  },
  {
    id: 'gala-2026',
    title: 'Certificate of Appreciation, Entrepreneurial Gala 2026',
    issuer: 'Department of Business Administration',
    year: '2026',
    kind: 'Certificate',
    description: 'For outstanding work on graphics and creative design.',
    images: [images.egalaCertificate],
  },
  {
    id: 'csharp-mvc-cert',
    title: 'C# .NET MVC Web Development',
    kind: 'Certificate',
  },
  {
    id: 'mci-web-development',
    title: 'Web Development Course',
    issuer: 'MCI Kotli',
    kind: 'Course',
  },
];
