/**
 * Anchors of the home page, in order. `nav: true` puts the link in the header;
 * `nested` marks a block that lives inside the section above it.
 */
export const sections = [
  { id: 'about', label: 'About', nav: true },
  { id: 'projects', label: 'Projects', nav: true },
  { id: 'skills', label: 'Skills', nav: true },
  { id: 'experience', label: 'Experience', nav: true },
  { id: 'resume', label: 'Resume', nav: false, nested: true },
  { id: 'gallery', label: 'Gallery', nav: true },
  { id: 'creator', label: 'Creator', nav: true },
  { id: 'achievements', label: 'Achievements', nav: true },
  { id: 'contact', label: 'Contact', nav: true },
] as const;

export type SectionId = (typeof sections)[number]['id'];
