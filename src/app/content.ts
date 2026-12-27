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
  points?: string[];
  stack: string[];
  links: Link[];
}

export interface Content {
  description: string;
  role: string;
  themeLabel: string;
  topLabel: string;
  macawLabel: string;
  macawPhrases: string[];
  contact: string;
  intro: string;
  experienceTitle: string;
  openSourceTitle: string;
  projectsTitle: string;
  otherLang: { label: string; path: string; lang: Lang };
  experience: Project[];
  openSource: Project[];
  projects: Project[];
}

export const EMAIL = 'bounoua.ilyas@outlook.com';

export const PROFILE_LINKS: Link[] = [
  { label: 'GitHub', url: 'https://github.com/ilyasbounoua' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ilyasbounoua' },
];

const PEPS_REPO = 'https://github.com/ilyasbounoua/PEPs';
const PLEVENTY_SITE = 'https://pleventy.vercel.app';
const PLEVENTY_REPO = 'https://github.com/ilyasbounoua/pleventy';
const PUSHUPS_REPO = 'https://github.com/ilyasbounoua/pushups-trainer';
const PROTON_PR = 'https://github.com/GloriousEggroll/proton-ge-custom/pull/854';

export const CONTENT: Record<Lang, Content> = {
  fr: {
    description: 'Ilyas Bounoua, ingénieur Full-Stack diplômé de Centrale Nantes.',
    role: 'ingénieur Full\u2060-\u2060Stack.',
    themeLabel: 'Changer de thème',
    topLabel: 'Retour en haut',
    macawLabel: 'Faire parler l’ara',
    macawPhrases: [
      'Clique-moi\u00a0!',
      'Angular\u00a0! Angular\u00a0!',
      'Ça marche chez moi\u00a0!',
      'C’est pas un bug, c’est une plume.',
      'TypeScript\u00a0! TypeScript\u00a0!',
      'J’ai relu ta PR\u00a0: LGTM\u00a0!',
      '99 bugs, 1 cacahuète.',
      'git push --force\u00a0! Oups.',
      'Croa… pardon, mauvais oiseau.',
      'Je répète, donc je teste.',
      'Moi\u00a0? Je viens de PEP’S.',
      'Arrête de cliquer\u00a0!',
      'Bon, encore un.',
    ],
    contact: 'Un poste, un projet, une question\u00a0? Écrivez-moi.',
    intro:
      'Diplômé de Centrale Nantes. Je développe des fonctionnalités de bout en bout, du cadrage produit au déploiement, surtout en Angular, TypeScript et Java Spring.',
    experienceTitle: 'Expérience',
    openSourceTitle: 'Open source',
    projectsTitle: 'Projets',
    otherLang: { label: 'English', path: '/en', lang: 'en' },
    experience: [
      {
        id: 'padoa',
        title: 'Padoa',
        context: 'Stage de fin d’études, avril – septembre 2026',
        summary:
          'Six mois de développement full-stack sur une plateforme SaaS de santé au travail.',
        points: [
          'Détection des doublons d’entreprises par SIREN, du pipeline d’indexation à l’interface.',
          'Révocation en masse des accès d’un utilisateur, qui remplace une requête manuelle en base.',
          'Vérification et enrichissement des prospects créés depuis les déclarations URSSAF.',
        ],
        stack: ['Angular', 'Redux', 'Node.js', 'TypeScript', 'ElasticSearch'],
        links: [{ label: 'Rapport (version publique)', url: 'files/Padoa_Rapport.pdf' }],
      },
    ],
    openSource: [
      {
        id: 'proton-ge',
        title: 'Proton-GE',
        context: 'Contribution intégrée, octobre 2026',
        summary:
          'Proton-GE fait tourner les jeux Windows sous Linux. J’y ai corrigé la manette DualShock 4 en Bluetooth\u00a0: les vibrations ne marchaient pas, et les activer coupait les commandes.',
        stack: ['C', 'Wine', 'Linux'],
        links: [{ label: 'Pull request', url: PROTON_PR }],
      },
      {
        id: 'pleventy',
        title: 'Pleventy',
        context: 'Projet personnel, 2026',
        summary:
          'Les événements de grandes villes de France réunis sur un seul site, avec recherche en langage courant, carte et détection des doublons entre sources.',
        stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'PostGIS'],
        links: [
          { label: 'Site', url: PLEVENTY_SITE },
          { label: 'Code', url: PLEVENTY_REPO },
        ],
      },
      {
        id: 'pushups-trainer',
        title: 'Push-ups Trainer',
        context: 'Projet personnel, 2026',
        summary:
          'Application Android gratuite et sans publicité qui mène de la première pompe à 100 d’affilée. Sans compte ni serveur\u00a0: les données restent sur le téléphone.',
        stack: ['TypeScript', 'React Native', 'Expo', 'Android'],
        links: [{ label: 'Code', url: PUSHUPS_REPO }],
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
        id: 'mutations',
        title: 'Mutations géniques',
        context: 'Projet individuel, UCLouvain, 2025',
        summary:
          'Compétition de machine learning\u00a0: prédire si une mutation est active à partir de 15\u00a0000 variables. Trois modèles combinés, 87,9\u00a0% de bonnes réponses en moyenne par classe.',
        stack: ['Python', 'scikit-learn', 'XGBoost', 'LightGBM'],
        links: [{ label: 'Rapport (en anglais)', url: 'files/en/Gene_Mutations_Report.pdf' }],
      },
    ],
  },
  en: {
    description: 'Ilyas Bounoua, Full-Stack Engineer and Centrale Nantes graduate.',
    role: 'Full\u2060-\u2060Stack Engineer.',
    themeLabel: 'Switch theme',
    topLabel: 'Back to top',
    macawLabel: 'Make the macaw talk',
    macawPhrases: [
      'Click me!',
      'Angular! Angular!',
      'Works on my machine!',
      'Not a bug, it’s a feather.',
      'TypeScript! TypeScript!',
      'Read your PR: LGTM!',
      '99 bugs, 1 peanut.',
      'git push --force! Oops.',
      'Meow… sorry, wrong animal.',
      'I repeat, therefore I test.',
      'Me? I’m from PEP’S.',
      'Stop clicking!',
      'Fine, one more.',
    ],
    contact: 'A job, a project, a question? Write to me.',
    intro:
      'Centrale Nantes graduate. I build features end to end, from product scoping to deployment, mostly with Angular, TypeScript and Java Spring.',
    experienceTitle: 'Experience',
    openSourceTitle: 'Open source',
    projectsTitle: 'Projects',
    otherLang: { label: 'Français', path: '/', lang: 'fr' },
    experience: [
      {
        id: 'padoa',
        title: 'Padoa',
        context: 'End-of-studies internship, April – September 2026',
        summary: 'Six months of full-stack development on an occupational-health SaaS platform.',
        points: [
          'Duplicate company detection by SIREN, from the indexing pipeline to the interface.',
          'Bulk revocation of a user’s access, replacing a manual database query.',
          'Verification and enrichment of prospects created from URSSAF declarations.',
        ],
        stack: ['Angular', 'Redux', 'Node.js', 'TypeScript', 'ElasticSearch'],
        links: [{ label: 'Report (public version)', url: 'files/en/Padoa_Report.pdf' }],
      },
    ],
    openSource: [
      {
        id: 'proton-ge',
        title: 'Proton-GE',
        context: 'Merged contribution, October 2026',
        summary:
          'Proton-GE runs Windows games on Linux. I fixed the DualShock 4 controller over Bluetooth: rumble did not work, and turning it on killed the inputs.',
        stack: ['C', 'Wine', 'Linux'],
        links: [{ label: 'Pull request', url: PROTON_PR }],
      },
      {
        id: 'pleventy',
        title: 'Pleventy',
        context: 'Personal project, 2026',
        summary:
          'Events in major French cities on one site, with plain-language search, a map and duplicate detection across sources.',
        stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'PostGIS'],
        links: [
          { label: 'Site', url: PLEVENTY_SITE },
          { label: 'Code', url: PLEVENTY_REPO },
        ],
      },
      {
        id: 'pushups-trainer',
        title: 'Push-ups Trainer',
        context: 'Personal project, 2026',
        summary:
          'A free, ad-free Android app that takes you from your first push-up to 100 in a row. No account, no server: your data stays on your phone.',
        stack: ['TypeScript', 'React Native', 'Expo', 'Android'],
        links: [{ label: 'Code', url: PUSHUPS_REPO }],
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
        id: 'mutations',
        title: 'Gene mutations',
        context: 'Individual project, UCLouvain, 2025',
        summary:
          'Machine learning competition: predicting whether a mutation is active from 15,000 features. Three combined models, 87.9% average accuracy per class.',
        stack: ['Python', 'scikit-learn', 'XGBoost', 'LightGBM'],
        links: [{ label: 'Report', url: 'files/en/Gene_Mutations_Report.pdf' }],
      },
    ],
  },
};
