export type IconName =
  | 'github' | 'linkedin' | 'instagram' | 'youtube' | 'whatsapp' | 'mail' | 'globe' | 'twitter'
  | 'facebook' | 'tiktok' | 'threads' | 'snapchat'
  | 'arrowRight' | 'arrowUpRight' | 'arrowUp' | 'download' | 'search' | 'sun' | 'moon'
  | 'menu' | 'x' | 'copy' | 'check' | 'code' | 'server' | 'database' | 'layout' | 'palette'
  | 'rocket' | 'wrench' | 'file' | 'award' | 'mapPin' | 'chevronLeft' | 'chevronRight'
  | 'users' | 'camera' | 'send' | 'alert' | 'eye' | 'graduation' | 'briefcase' | 'home' | 'contrast';

/** A responsive image. `original` is the untouched asset path under public/. */
export interface ImageAsset {
  /** Original file, path relative to the site root. */
  original: string;
  /** Slug of the WebP derivatives in /images/optimized (written by scripts/optimize-images.mjs). */
  slug?: string;
  /** Available derivative widths, ascending. */
  widths?: number[];
  width: number;
  height: number;
  alt: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'instagram' | 'youtube' | 'twitter' | 'facebook' | 'tiktok' | 'threads' | 'snapchat' | 'whatsapp';
  label: string;
  handle: string;
  url: string;
  icon: IconName;
}

export type ProjectCategory = 'Web' | 'Backend' | 'Desktop' | 'Mobile' | 'Startup' | 'Personal tools';

export type ProjectStatus = 'released' | 'live' | 'mvp' | 'development' | 'completed';

export interface ArchitectureNode {
  label: string;
  detail: string;
}

export interface Showcase {
  tags: [string, ...string[]];
  motto: string[];
  features: { icon: 'file' | 'book' | 'users' | 'download'; label: string }[];
  /** Small labels floating over the screens on wide displays. */
  chips: [string, string, string];
  /** Phone screenshot shown beside each of `screenshots`, in the same order. */
  phones: ImageAsset[];
  note: string;
}

export interface Project {
  slug: string;
  title: string;
  /** One line shown on cards and in search. */
  summary: string;
  categories: ProjectCategory[];
  status: ProjectStatus;
  /** Free-text status note shown next to the badge on the detail page. */
  statusNote: string;
  stack: string[];
  /** Year work started. Leave undefined when not verified. */
  year?: number;
  liveUrl?: string;
  liveLabel?: string;
  /** Shows a countdown until `at`, then marks the project as live by itself. */
  launch?: { at: string; liveNote: string };
  repoUrl?: string;
  /** Small app logo shown on the card. */
  logo?: ImageAsset;
  cover?: ImageAsset;
  /** The screenshots are portrait phone screens, so they are framed as phones. */
  phoneShots?: boolean;
  /** Shown in the case study gallery. */
  screenshots: ImageAsset[];
  /** Button names for switching screenshots on the home page, in the same order. */
  shotLabels?: string[];
  /** Gives the project its own large card with a laptop and a phone screen. */
  showcase?: Showcase;
  /** Key features listed on the card of a project that has no screenshot. */
  highlights?: string[];
  /** Order on the home page under the default sort. */
  order: number;
  caseStudy: {
    overview: string[];
    problem: string;
    audience: string[];
    role: string;
    features: string[];
    /** Rendered left-to-right as a simple flow diagram. */
    architecture?: { caption: string; nodes: ArchitectureNode[] };
    challenges: string[];
    lessons: string[];
  };
}

export type SkillCategory = 'Frontend' | 'Backend' | 'Database' | 'Architecture and Tools';

export interface Skill {
  name: string;
  /** Slugs of the projects that use it. */
  projects: string[];
}

export interface SkillGroup {
  category: SkillCategory;
  icon: IconName;
  items: Skill[];
}

export type ExperienceKind = 'Founder' | 'Design' | 'Event' | 'Academic project';

export interface ExperienceEntry {
  period: string;
  title: string;
  organisation: string;
  summary: string;
  points?: string[];
  kind: ExperienceKind;
  link?: { label: string; url: string };
}

export interface EducationEntry {
  period: string;
  title: string;
  organisation: string;
  summary?: string;
}

export interface GalleryPhoto {
  image: ImageAsset;
  /** Short kind and year, e.g. "Team · 2025". */
  tag: string;
  caption: string;
}

export type AchievementKind = 'Award' | 'Certificate' | 'Course';

export interface Achievement {
  id: string;
  title: string;
  /** Leave undefined when the issuer is not verified. */
  issuer?: string;
  /** Leave undefined when the date is not verified. */
  year?: string;
  kind: AchievementKind;
  description?: string;
  /** Certificate or event photos. The first one is the card cover. */
  images?: ImageAsset[];
  verifyUrl?: string;
}

export type InquiryId = 'software' | 'collaboration' | 'content' | 'events';

export interface Inquiry {
  id: InquiryId;
  label: string;
}
