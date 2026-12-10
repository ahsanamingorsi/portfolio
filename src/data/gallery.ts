import { images } from './images';
import type { GalleryPhoto } from './types';

/**
 * Photos on the Gallery table, in order. The resting places in Gallery.tsx
 * are made for seven; add a place there when you add a photo.
 */
export const gallery: GalleryPhoto[] = [
  { image: images.galaPortrait, tag: 'Event · 2026', caption: 'At the Entrepreneurial Gala' },
  { image: images.egalaCertificate, tag: 'Award · 2026', caption: 'Certificate of appreciation at the Entrepreneurial Gala' },
  { image: images.eicGraphicsTeam, tag: 'Team · 2025', caption: 'EIC 25 graphics team' },
  { image: images.eicAward, tag: 'Award · 2025', caption: 'EIC 25 award plaque' },
  { image: images.eicAwardStage, tag: 'Award · 2025', caption: 'Receiving the award on stage' },
  { image: images.secMediaTeam, tag: 'Team · 2024', caption: 'SEC 2024 media team' },
  { image: images.egalaStage, tag: 'Event · 2026', caption: 'On stage at the Entrepreneurial Gala' },
];
