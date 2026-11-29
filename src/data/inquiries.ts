import type { Inquiry } from './types';

/** Topics offered by the contact form; the chosen label becomes the email subject. */
export const inquiries: Inquiry[] = [
  { id: 'software', label: 'Software project' },
  { id: 'collaboration', label: 'Collaboration' },
  { id: 'content', label: 'Content and video' },
  { id: 'events', label: 'Events and media' },
];
