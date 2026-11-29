import { personal } from './personal';
import type { SocialLink } from './types';

export const socialLinks: SocialLink[] = [
  { id: 'github', label: 'GitHub', handle: 'ahsanamingorsi', url: 'https://github.com/ahsanamingorsi', icon: 'github' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'ahsanamingorsi', url: 'https://www.linkedin.com/in/ahsanamingorsi/', icon: 'linkedin' },
  { id: 'instagram', label: 'Instagram', handle: '@ahsan.amin.gorsi', url: 'https://www.instagram.com/ahsan.amin.gorsi/', icon: 'instagram' },
  { id: 'youtube', label: 'YouTube', handle: '@ahsanamingorsi', url: 'https://www.youtube.com/@ahsanamingorsi', icon: 'youtube' },
  { id: 'twitter', label: 'X', handle: '@ahsanamingorsi', url: 'https://x.com/ahsanamingorsi', icon: 'twitter' },
  { id: 'whatsapp', label: 'WhatsApp', handle: 'Send a message', url: personal.whatsappUrl, icon: 'whatsapp' },
];

export const socialLink = (id: SocialLink['id']) => socialLinks.find((s) => s.id === id)!;
