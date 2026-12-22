/*
 * Creator section. Follower numbers were checked on 10 December 2026
 * (LinkedIn and TikTok as given by Ahsan). They do not update by themselves.
 */

export type Platform = 'facebook' | 'linkedin' | 'tiktok' | 'instagram' | 'github' | 'youtube' | 'x' | 'threads' | 'snapchat';

export interface CreatorAccount {
  platform: Platform;
  label: string;
  handle: string;
  /** null when the platform does not show a count. */
  followers: number | null;
  url: string;
  /** Brand colour, used for the icon and the hover fill. */
  colour: string;
}

export const creatorAccounts: CreatorAccount[] = [
  { platform: 'facebook', label: 'Facebook', handle: 'ahsanamingorsi', followers: 1285, url: 'https://www.facebook.com/ahsanamingorsi', colour: '#1877F2' },
  { platform: 'linkedin', label: 'LinkedIn', handle: 'ahsanamingorsi', followers: 480, url: 'https://www.linkedin.com/in/ahsanamingorsi/', colour: '#0A66C2' },
  { platform: 'tiktok', label: 'TikTok', handle: '@ahsanamingorsi', followers: 135, url: 'https://www.tiktok.com/@ahsanamingorsi', colour: '#111827' },
  { platform: 'instagram', label: 'Instagram', handle: '@ahsanamingorsi', followers: 21, url: 'https://www.instagram.com/ahsanamingorsi/', colour: '#C13584' },
  { platform: 'github', label: 'GitHub', handle: 'ahsanamingorsi', followers: 5, url: 'https://github.com/ahsanamingorsi', colour: '#374151' },
  { platform: 'youtube', label: 'YouTube', handle: '@ahsanamingorsi', followers: 4, url: 'https://www.youtube.com/@ahsanamingorsi', colour: '#E11D2E' },
  { platform: 'x', label: 'X', handle: '@ahsanamingorsi', followers: 4, url: 'https://x.com/ahsanamingorsi', colour: '#0F172A' },
  { platform: 'threads', label: 'Threads', handle: '@ahsanamingorsi', followers: 3, url: 'https://www.threads.com/@ahsanamingorsi', colour: '#262626' },
  { platform: 'snapchat', label: 'Snapchat', handle: 'ahsanamingorsi', followers: null, url: 'https://www.snapchat.com/add/ahsanamingorsi', colour: '#7A6A00' },
];

/** Counted in the total without a card of their own: the second Instagram account (ahsan.amin.gorsi). */
const otherFollowers = 989;

const counted = creatorAccounts.filter((a) => a.followers !== null);

/** Rounded down to the hundred, so the "+" stays true. */
export const followerTotal = Math.floor((counted.reduce((sum, a) => sum + a.followers!, 0) + otherFollowers) / 100) * 100;
export const platformCount = counted.length;

/** YouTube Shorts, newest first. */
export const creatorVideos = [
  { id: 'myvdFX0GwrY', tag: 'Resomity', title: 'Exam kal hai aur past papers nahi mile?' },
  { id: 'MyCFAk9kuL0', tag: 'Coding', title: 'Stop watching coding tutorials. Start building projects.' },
  { id: 'jypnihLg4q8', tag: 'Day 02', title: 'Stop overthinking, start doing' },
];
