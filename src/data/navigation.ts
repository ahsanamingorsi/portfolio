/**
 * Anchors of the home page, in order. `nav: true` puts the link in the header;
 * `nested` marks a block that lives inside the section above it.
 */
export const sections = [
  { id: 'about', label: 'About', nav: true },
  { id: 'skills', label: 'Skills', nav: true },
  { id: 'projects', label: 'Projects', nav: true },
  { id: 'experience', label: 'Journey', nav: true },
  { id: 'resume', label: 'Resume', nav: false, nested: true },
  { id: 'achievements', label: 'Achievements', nav: false },
  { id: 'gallery', label: 'Gallery', nav: false, nested: true },
  { id: 'creator', label: 'Creator Studio', nav: false },
  { id: 'contact', label: 'Contact', nav: true },
  { id: 'services', label: 'Services', nav: false, nested: true },
] as const;

export type SectionId = (typeof sections)[number]['id'];
