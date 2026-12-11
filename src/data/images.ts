import type { ImageAsset } from './types';

/**
 * Every image the site uses. `original` paths are relative to public/ and are
 * never renamed, so old image links keep working.
 * Derivatives are written by `npm run images`.
 */
export const images = {
  profile: {
    original: 'source/images/profile-2026.webp', slug: 'profile', widths: [480, 960],
    width: 960, height: 960, alt: 'Portrait of Ahsan Amin Gorsi in a navy blazer',
  },
  aboutPortrait: {
    original: 'source/images/profile-about-2026.webp', slug: 'profile-about', widths: [480, 960],
    width: 1598, height: 2000, alt: 'Portrait of Ahsan Amin Gorsi in a navy blazer and white shirt',
  },
  galaPortrait: {
    original: 'source/images/gala-2026-portrait.jpg', slug: 'gala-2026-portrait', widths: [640, 1068],
    width: 1068, height: 1600, alt: 'Ahsan Amin Gorsi in front of the Entrepreneurial Gala 2026 screen',
  },
  eicAward: {
    original: 'source/images/Award.jpeg', slug: 'eic25-award', widths: [640, 1280],
    width: 1280, height: 1280, alt: 'Award plaque presented to Ahsan Amin Gorsi by the University of Kotli AJK',
  },
  eicAwardStage: {
    original: 'source/images/eic-award-stage.jpg', slug: 'eic25-award-stage', widths: [480],
    width: 480, height: 320, alt: 'Ahsan receiving the award on stage at EIC 25',
  },
  egalaCertificate: {
    original: 'source/images/E-Gala 2026 {Apprication Certificate ).jpeg', slug: 'egala-2026-certificate', widths: [640, 1280],
    width: 1280, height: 854, alt: 'Ahsan receiving a certificate of appreciation at the Entrepreneurial Gala 2026',
  },
  eicGraphicsTeam: {
    original: 'source/images/EIC-25 Team Graphics.jpg', slug: 'eic25-graphics-team', widths: [640, 1024],
    width: 1024, height: 1148, alt: 'The EIC 2025 graphics team at the University of Kotli',
  },
  secMediaTeam: {
    original: 'source/images/SEC MEDIA TEAM 2024.jpg', slug: 'sec-2024-media-team', widths: [640, 1040],
    width: 1040, height: 893, alt: 'Team Media poster for the 2nd Startup and Entrepreneurship Conference 2024',
  },
  lifeosDashboard: {
    original: 'source/images/projects/lifeos-dashboard.png', slug: 'lifeos-dashboard', widths: [640, 1280],
    width: 1280, height: 686, alt: 'Life OS dashboard in the dark theme',
  },
  lifeosDashboardLight: {
    original: 'source/images/projects/lifeos-dashboard-light.png', slug: 'lifeos-dashboard-light', widths: [640, 1280],
    width: 1280, height: 686, alt: 'Life OS dashboard in the light theme',
  },
  lifeosNewTask: {
    original: 'source/images/projects/lifeos-new-task.png', slug: 'lifeos-new-task', widths: [640, 1280],
    width: 1280, height: 686, alt: 'Life OS new task form',
  },
  resomityHome: {
    original: 'source/images/projects/resomity-home.png', slug: 'resomity-home', widths: [640, 869],
    width: 869, height: 543, alt: 'Resomity home page',
  },
  resomityDashboard: {
    original: 'source/images/projects/resomity-dashboard.png', slug: 'resomity-dashboard', widths: [640, 1280],
    width: 1280, height: 800, alt: 'Resomity dashboard in the dark theme',
  },
  resomityDashboardLight: {
    original: 'source/images/projects/resomity-dashboard-light.png', slug: 'resomity-dashboard-light', widths: [640, 1280],
    width: 1280, height: 800, alt: 'Resomity dashboard in the light theme',
  },
  resomityPhoneDark: {
    original: 'source/images/projects/resomity-phone-dark.png', slug: 'resomity-phone-dark', widths: [423],
    width: 423, height: 867, alt: 'Resomity on a phone in the dark theme',
  },
  resomityPhoneLight: {
    original: 'source/images/projects/resomity-phone-light.png', slug: 'resomity-phone-light', widths: [423],
    width: 423, height: 867, alt: 'Resomity on a phone in the light theme',
  },
  askpapergenHome: {
    original: 'source/images/projects/askpapergen-home.png', slug: 'askpapergen-home', widths: [640, 1024],
    width: 1024, height: 900, alt: 'AskPaperGen home page with a sample exam paper',
  },
  askpapergenEditor: {
    original: 'source/images/projects/askpapergen-generator.png', slug: 'askpapergen-generator', widths: [640, 1024],
    width: 1024, height: 778, alt: 'AskPaperGen paper editor with a live page preview',
  },
  flixsanHome: {
    original: 'source/images/projects/flixsan-home.webp', slug: 'flixsan-home', widths: [640, 1280],
    width: 1440, height: 1640, alt: 'FlixSan home page with a featured movie, search, categories and movie cards',
  },
  flixsanMovie: {
    original: 'source/images/projects/flixsan-movie.webp', slug: 'flixsan-movie', widths: [640, 1280],
    width: 1440, height: 1240, alt: 'FlixSan movie page with the rating, description and similar movies',
  },
  flixsanAdmin: {
    original: 'source/images/projects/flixsan-admin.webp', slug: 'flixsan-admin', widths: [640, 1280],
    width: 1440, height: 1140, alt: 'FlixSan admin panel with the movie list and edit and delete buttons',
  },
  flixsanMobile: {
    original: 'source/images/projects/flixsan-mobile.webp', slug: 'flixsan-mobile', widths: [560],
    width: 560, height: 1250, alt: 'FlixSan home page on a phone',
  },
  monivoHome: {
    original: 'source/images/projects/monivo-home.webp', slug: 'monivo-home', widths: [360, 720],
    width: 900, height: 1841, alt: 'Monivo home screen with the available balance and this month’s spending',
  },
  monivoHousehold: {
    original: 'source/images/projects/monivo-household.webp', slug: 'monivo-household', widths: [360, 720],
    width: 900, height: 1841, alt: 'Monivo household mode with the money left for this month and a daily limit',
  },
  monivoAnalytics: {
    original: 'source/images/projects/monivo-analytics.webp', slug: 'monivo-analytics', widths: [360, 720],
    width: 900, height: 1841, alt: 'Monivo analytics with total spending, savings rate and insights',
  },
  monivoAccounts: {
    original: 'source/images/projects/monivo-accounts.webp', slug: 'monivo-accounts', widths: [360, 720],
    width: 900, height: 1841, alt: 'Monivo accounts: cash, mobile wallet and bank balances',
  },
  monivoBudgets: {
    original: 'source/images/projects/monivo-budgets.webp', slug: 'monivo-budgets', widths: [360, 720],
    width: 900, height: 1841, alt: 'Monivo monthly budgets with progress bars',
  },
  monivoBills: {
    original: 'source/images/projects/monivo-bills.webp', slug: 'monivo-bills', widths: [360, 720],
    width: 900, height: 1841, alt: 'Monivo list of bills to pay with due dates',
  },
  monivoRation: {
    original: 'source/images/projects/monivo-ration.webp', slug: 'monivo-ration', widths: [360, 720],
    width: 900, height: 1841, alt: 'Monivo ration shopping list with quantities and prices',
  },
  monivoLoans: {
    original: 'source/images/projects/monivo-loans.webp', slug: 'monivo-loans', widths: [360, 720],
    width: 900, height: 1841, alt: 'Monivo loans screen showing money lent and the amount still due',
  },
  monivoLogo: {
    original: 'source/images/projects/monivo-logo.png', slug: 'monivo-logo', widths: [128],
    width: 724, height: 724, alt: 'Monivo logo',
  },
  resumePreview: {
    original: 'images/optimized/resume-preview-1100.webp',
    width: 1100, height: 1556, alt: 'Preview of the one-page CV of Ahsan Amin Gorsi',
  },
} satisfies Record<string, ImageAsset>;
