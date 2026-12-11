import { images } from './images';
import type { Project, ProjectCategory, ProjectStatus } from './types';

export const projectCategories: ProjectCategory[] = [
  'Startup', 'Web', 'Backend', 'Desktop', 'Mobile', 'Personal tools',
];

export const statusMeta: Record<ProjectStatus, { label: string; tone: 'active' | 'neutral'; rank: number }> = {
  released: { label: 'Released', tone: 'active', rank: 0 },
  live: { label: 'Active', tone: 'active', rank: 1 },
  mvp: { label: 'MVP in development', tone: 'neutral', rank: 2 },
  development: { label: 'In development', tone: 'neutral', rank: 3 },
  completed: { label: 'Completed', tone: 'neutral', rank: 4 },
};

/*
 * Add a project by appending an object here. Its card, page, search entry and
 * sitemap line are created automatically. Only publish what can be verified.
 *
 * `cover` and `screenshots` are optional: a project without them shows a plain
 * placeholder that says no screenshot has been added.
 */
export const projects: Project[] = [
  {
    slug: 'resomity',
    order: 1,
    title: 'Resomity',
    summary:
      'A study resource-sharing platform that connects students and teachers through educational resources.',
    categories: ['Startup', 'Web', 'Backend'],
    status: 'mvp',
    statusNote: 'The MVP is in development. It launches on 30 December 2026.',
    liveUrl: 'https://resomity.com',
    liveLabel: 'Visit resomity.com',
    launch: { at: '2026-12-30T00:00:00+05:00', liveNote: 'Now live at resomity.com.' },
    stack: ['Angular', 'ASP.NET Core Web API', 'SQL Server', 'C#', 'ASP.NET MVC (first build)'],
    year: 2025,
    cover: images.resomityHome,
    screenshots: [images.resomityHome, images.resomityDashboard, images.resomityDashboardLight],
    shotLabels: ['Home page', 'Dashboard', 'Light theme'],
    showcase: {
      tags: ['Featured · Founder', 'MVP in development'],
      motto: ['Learn', 'Share', 'Connect'],
      features: [
        { icon: 'file', label: 'Notes and slides' },
        { icon: 'book', label: 'Books and past papers' },
        { icon: 'users', label: 'Student and teacher accounts' },
        { icon: 'download', label: 'Resource viewing and downloading' },
      ],
      chips: ['Notes', 'Slides', 'Exam papers'],
      phones: [images.resomityPhoneDark, images.resomityPhoneDark, images.resomityPhoneLight],
      note: 'Launching 30 December 2026',
    },
    caseStudy: {
      overview: [
        'Resomity is an educational resource-sharing platform. Students and teachers upload academic materials, and others can find, view and download them.',
        'I founded it in 2025 and built the first version with ASP.NET MVC and C#, with user profiles, file management and a points system. The current work is an MVP with an Angular client, an ASP.NET Core Web API and SQL Server.',
      ],
      problem:
        'Notes, slides, books and past papers are hard to find in one place when a student needs them.',
      audience: ['Students', 'Teachers who share course material'],
      role: 'Founder and developer. I plan the product, design the interface and write the code.',
      features: [
        'Educational resources organised for browsing',
        'Notes and slides',
        'Books and past papers',
        'Student and teacher accounts',
        'File management for uploads',
        'Resource viewing and downloading',
      ],
      architecture: {
        caption: 'Planned architecture for the MVP',
        nodes: [
          { label: 'Angular client', detail: 'Browsing, upload and account screens' },
          { label: 'ASP.NET Core Web API', detail: 'Accounts, resources and file handling' },
          { label: 'SQL Server', detail: 'Users, resources and metadata' },
        ],
      },
      challenges: [],
      lessons: [],
    },
  },
  {
    slug: 'lifeos',
    order: 2,
    title: 'Life OS',
    summary:
      'A personal productivity and life management app for tasks, projects, studies and goals, on Windows and Android.',
    categories: ['Desktop', 'Mobile', 'Personal tools'],
    status: 'released',
    statusNote: 'Released on GitHub with a Windows installer and an Android APK. The installer is not signed, so Windows may show a warning.',
    stack: ['C#', '.NET MAUI Blazor Hybrid', 'SQLite'],
    year: 2026,
    liveUrl: 'https://github.com/ahsanamingorsi/Life-OS/releases/latest',
    liveLabel: 'Download',
    repoUrl: 'https://github.com/ahsanamingorsi/Life-OS',
    cover: images.lifeosDashboard,
    screenshots: [images.lifeosDashboard, images.lifeosDashboardLight, images.lifeosNewTask],
    shotLabels: ['Dashboard', 'Light theme', 'New task'],
    caseStudy: {
      overview: [
        'Life OS is a personal planner that keeps tasks, projects, studies, skills, goals and daily prayers in one place, with dark and light themes.',
        'The source code is public under the MIT license, and each version is published on GitHub Releases.',
      ],
      problem:
        'Tasks, projects, studies and personal goals end up spread across separate apps.',
      audience: ['Students and anyone planning their own work and study'],
      role: 'Developer.',
      features: [
        'Dashboard that shows what to do next',
        'One-time and repeated tasks with streaks',
        'Goals linked to tasks, and a simple project board',
        'Study subjects, study sessions and skills',
        'Focus timer and stopwatch',
        'Sync between phone and PC',
        'Export and import of your data as a backup',
      ],
      architecture: {
        caption: 'How the solution is organised',
        nodes: [
          { label: 'LifeOS.App', detail: '.NET MAUI Blazor Hybrid pages and layout' },
          { label: 'LifeOS.Core', detail: 'Data models and shared logic' },
          { label: 'SQLite', detail: 'Local database with migrations' },
        ],
      },
      challenges: [],
      lessons: [],
    },
  },
  {
    slug: 'monivo',
    order: 3,
    title: 'Monivo',
    summary: 'A money management app for personal and household spending on Android, in English, Urdu and Roman Urdu.',
    categories: ['Mobile', 'Personal tools'],
    status: 'development',
    statusNote: 'In development. There is no public download or repository yet.',
    stack: ['C#', '.NET MAUI', 'MVVM', 'SQLite'],
    year: 2026,
    logo: images.monivoLogo,
    cover: images.monivoHome,
    phoneShots: true,
    // The card on the home page shows the first three.
    screenshots: [images.monivoHome, images.monivoHousehold, images.monivoAnalytics, images.monivoAccounts, images.monivoBudgets, images.monivoBills, images.monivoRation, images.monivoLoans],
    shotLabels: ['Home', 'Household', 'Analytics'],
    caseStudy: {
      overview: [
        'Monivo is an Android, offline-first personal money manager. The finance database stays in the app’s private storage on the device, with no account, cloud service or bank connection.',
        'It has a personal mode and a household mode for running a home: a monthly amount with a daily spending limit, a ration list, bills, committee installments and staff salaries.',
      ],
      problem:
        'Keeping track of where money comes from and where it goes, without handing financial data to an online service.',
      audience: ['Individuals managing their own money', 'People who run a household budget'],
      role: 'Developer.',
      features: [
        'Income and expense entry with a built-in calculator',
        'Accounts and transfers, including transfer fees',
        'Daily, weekly and monthly budgets',
        'Reports with category and spending-trend charts',
        'Loans with partial repayments, and savings goals',
        'Searchable transaction history',
        'Reminders, and database backup and restore',
        'Household mode with a monthly amount and a daily spending limit',
        'Ration list, bills, committee installments and staff salaries',
        'English, Urdu and Roman Urdu',
        'Light and dark themes',
      ],
      architecture: {
        caption: 'Layers, following Clean Architecture boundaries',
        nodes: [
          { label: '.NET MAUI app', detail: 'Android screens with MVVM' },
          { label: 'Application and Domain', detail: 'Rules for money, budgets and loans' },
          { label: 'SQLite', detail: 'Local, versioned database' },
        ],
      },
      challenges: [],
      lessons: [],
    },
  },
  {
    slug: 'askpapergen',
    order: 4,
    title: 'AskPaperGen',
    summary:
      'An exam paper formatting tool that helps teachers prepare structured question papers, with Urdu support and PDF export.',
    categories: ['Web', 'Personal tools'],
    status: 'live',
    statusNote: 'Online and usable in the browser.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://ahsanamingorsi.github.io/AskPaperGen/',
    liveLabel: 'Open app',
    repoUrl: 'https://github.com/ahsanamingorsi/AskPaperGen',
    cover: images.askpapergenHome,
    screenshots: [images.askpapergenHome, images.askpapergenEditor],
    shotLabels: ['Home', 'Paper editor'],
    caseStudy: {
      overview: [
        'AskPaperGen is a browser-based tool for creating and formatting examination papers. A teacher writes or scans the questions, picks a template and header, checks the A4 preview and prints or saves a PDF.',
        'Papers, drafts and templates stay in the browser on the teacher’s own device.',
      ],
      problem:
        'Formatting an exam paper in a word processor is slow, especially with sections, marks, tables, images and Urdu text running right to left.',
      audience: ['Teachers', 'Schools, colleges and academies'],
      role: 'Developer and designer.',
      features: [
        'MCQs, short questions and long questions with sections and marks',
        'Exam paper templates and a template designer',
        'Images and tables inside papers',
        'Urdu right-to-left support',
        'Live A4 preview and PDF export',
        'Text scanner that reads questions from a photo',
        'Works offline as an installable app',
      ],
      architecture: {
        caption: 'How a paper moves through the tool',
        nodes: [
          { label: 'Write or scan', detail: 'Questions, sections and marks' },
          { label: 'Format', detail: 'Template, header, Urdu RTL' },
          { label: 'Preview', detail: 'Live A4 page' },
          { label: 'Export', detail: 'Print or save as PDF' },
        ],
      },
      challenges: [],
      lessons: [],
    },
  },
  {
    slug: 'flixsan',
    order: 5,
    title: 'FlixSan',
    summary: 'A movie catalogue web app with search, category filtering and an admin area for managing entries.',
    categories: ['Web', 'Backend'],
    status: 'completed',
    statusNote: 'The source code is public.',
    stack: ['ASP.NET Core MVC', 'C#', 'Entity Framework Core', 'SQL Server', 'Bootstrap'],
    year: 2025,
    repoUrl: 'https://github.com/ahsanamingorsi/FlixSan',
    cover: images.flixsanHome,
    screenshots: [images.flixsanHome, images.flixsanMovie, images.flixsanAdmin, images.flixsanMobile],
    shotLabels: ['Home', 'Movie', 'Admin'],
    caseStudy: {
      overview: [
        'FlixSan is a movie catalogue built with ASP.NET Core MVC. Movie details are stored in SQL Server through Entity Framework Core and shown as cards with a rating and category.',
      ],
      problem: 'Browsing and maintaining a collection of movie details in one place.',
      audience: ['People browsing movies', 'The person who maintains the catalogue'],
      role: 'Developer.',
      features: [
        'Movie cards with description, rating and category',
        'Search by movie name',
        'Filter by category',
        'Admin page to add, edit and delete movies',
      ],
      architecture: {
        caption: 'Data flow',
        nodes: [
          { label: 'Razor views', detail: 'Browsing and admin pages' },
          { label: 'MVC controller', detail: 'Search, filter and updates' },
          { label: 'SQL Server', detail: 'Movie records through Entity Framework Core' },
        ],
      },
      challenges: [],
      lessons: [],
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Route of a project page. The trailing slash matches how GitHub Pages serves it. */
export const projectPath = (slug: string) => `/projects/${slug}/`;
