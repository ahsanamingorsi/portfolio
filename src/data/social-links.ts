import { personal } from './personal';
import type { SocialLink } from './types';

export const socialLinks: SocialLink[] = [
  { id: 'github', label: 'GitHub', handle: 'ahsanamingorsi', url: 'https://github.com/ahsanamingorsi', icon: 'github' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'ahsanamingorsi', url: 'https://www.linkedin.com/in/ahsanamingorsi/', icon: 'linkedin' },
  { id: 'instagram', label: 'Instagram', handle: '@ahsanamingorsi', url: 'https://www.instagram.com/ahsanamingorsi/', icon: 'instagram' },
  { id: 'youtube', label: 'YouTube', handle: '@ahsanamingorsi', url: 'https://www.youtube.com/@ahsanamingorsi', icon: 'youtube' },
  { id: 'twitter', label: 'X', handle: '@ahsanamingorsi', url: 'https://x.com/ahsanamingorsi', icon: 'twitter' },
  { id: 'facebook', label: 'Facebook', handle: 'ahsanamingorsi', url: 'https://www.facebook.com/ahsanamingorsi', icon: 'facebook' },
  { id: 'tiktok', label: 'TikTok', handle: '@ahsanamingorsi', url: 'https://www.tiktok.com/@ahsanamingorsi', icon: 'tiktok' },
  { id: 'threads', label: 'Threads', handle: '@ahsanamingorsi', url: 'https://www.threads.com/@ahsanamingorsi', icon: 'threads' },
  { id: 'snapchat', label: 'Snapchat', handle: 'ahsanamingorsi', url: 'https://www.snapchat.com/add/ahsanamingorsi', icon: 'snapchat' },
  { id: 'whatsapp', label: 'WhatsApp', handle: 'Send a message', url: personal.whatsappUrl, icon: 'whatsapp' },
];

export const socialLink = (id: SocialLink['id']) => socialLinks.find((s) => s.id === id)!;
