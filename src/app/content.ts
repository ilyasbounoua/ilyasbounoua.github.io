export type Lang = 'fr' | 'en';

export interface Link {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  context: string;
  summary: string;
  stack: string[];
  links: Link[];
}

export interface Content {
  description: string;
  role: string;
  intro: string;
  experienceTitle: string;
  projectsTitle: string;
  otherLang: { label: string; path: string; lang: Lang };
  experience: Project[];
  projects: Project[];
}

export const PROFILE_LINKS: Link[] = [
  { label: 'GitHub', url: 'https://github.com/ilyasbounoua' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ilyasbounoua' },
];

const PEPS_REPO = 'https://github.com/ilyasbounoua/PEPs';
const JOB_SEARCH_REPO = 'https://github.com/ilyasbounoua/job-search-claude';
const SAMWEIGHT_REPO = 'https://github.com/ibouftini/SamWeight2024';

export const CONTENT: Record<Lang, Content> = {
  fr: {
    description: 'Ilyas Bounoua, ingénieur Full-Stack diplômé de Centrale Nantes.',
    role: 'Ingénieur Full-Stack, Centrale Nantes',
    intro:
      'Je développe des fonctionnalités de bout en bout, du cadrage produit au déploiement, surtout en Angular, TypeScript et Java Spring.',
    experienceTitle: 'Expérience',
    projectsTitle: 'Projets',
    otherLang: { label: 'English', path: '/en', lang: 'en' },
    experience: [
      {
        id: 'padoa',
        title: 'Padoa',
        context: 'Stage de fin d’études, avril – septembre 2026',
        summary:
          'Détection de doublons d’entreprises par SIREN et révocation en masse des accès, sur une plateforme SaaS de santé au travail.',
        stack: ['Angular', 'Redux', 'Node.js', 'TypeScript', 'ElasticSearch'],
        links: [{ label: 'Rapport (version publique)', url: 'files/Padoa_Rapport.pdf' }],
      },
    ],
    projects: [
      {
        id: 'peps',
        title: 'PEP’S',
        context: 'Projet à 6 avec Planète Sauvage, 2025 – 2026',
        summary:
          'Plateforme de suivi du comportement des aras. J’ai développé le front Angular et la première API REST Spring.',
        stack: ['Angular', 'Java', 'Spring', 'PostgreSQL', 'Docker'],
        links: [{ label: 'Code', url: PEPS_REPO }],
      },
      {
        id: 'job-search',
        title: 'Job Search with Claude Code',
        context: 'Projet open source, 2026',
        summary:
          'Un espace de travail Claude Code pour organiser sa recherche d’emploi : plan du jour, suivi des candidatures, préparation des appels.',
        stack: ['Claude Code'],
        links: [{ label: 'Code', url: JOB_SEARCH_REPO }],
      },
      {
        id: 'samweight',
        title: 'SamWeight',
        context: 'Projet avec Hera-Mi, 2024 – 2025',
        summary:
          'Détection du cancer du sein sur mammographies : sensibilité passée de 70,3 % à 81,2 % à 95 % de spécificité.',
        stack: ['Python', 'Deep learning'],
        links: [{ label: 'Code', url: SAMWEIGHT_REPO }],
      },
    ],
  },
  en: {
    description: 'Ilyas Bounoua, Full-Stack Engineer and Centrale Nantes graduate.',
    role: 'Full-Stack Engineer, Centrale Nantes',
    intro:
      'I build features end to end, from product scoping to deployment, mostly with Angular, TypeScript and Java Spring.',
    experienceTitle: 'Experience',
    projectsTitle: 'Projects',
    otherLang: { label: 'Français', path: '/', lang: 'fr' },
    experience: [
      {
        id: 'padoa',
        title: 'Padoa',
        context: 'End-of-studies internship, April – September 2026',
        summary:
          'Duplicate company detection by SIREN and bulk access revocation, on an occupational-health SaaS platform.',
        stack: ['Angular', 'Redux', 'Node.js', 'TypeScript', 'ElasticSearch'],
        links: [{ label: 'Report (public version)', url: 'files/en/Padoa_Report.pdf' }],
      },
    ],
    projects: [
      {
        id: 'peps',
        title: 'PEP’S',
        context: 'Team of 6 with Planète Sauvage, 2025 – 2026',
        summary:
          'Platform for monitoring macaw behaviour. I built the Angular front end and the first Spring REST API.',
        stack: ['Angular', 'Java', 'Spring', 'PostgreSQL', 'Docker'],
        links: [{ label: 'Code', url: PEPS_REPO }],
      },
      {
        id: 'job-search',
        title: 'Job Search with Claude Code',
        context: 'Open source project, 2026',
        summary:
          'A Claude Code workspace for running a job search: daily plan, application tracking, call preparation.',
        stack: ['Claude Code'],
        links: [{ label: 'Code', url: JOB_SEARCH_REPO }],
      },
      {
        id: 'samweight',
        title: 'SamWeight',
        context: 'Project with Hera-Mi, 2024 – 2025',
        summary:
          'Breast cancer detection on mammograms: sensitivity raised from 70.3% to 81.2% at 95% specificity.',
        stack: ['Python', 'Deep learning'],
        links: [{ label: 'Code', url: SAMWEIGHT_REPO }],
      },
    ],
  },
};
