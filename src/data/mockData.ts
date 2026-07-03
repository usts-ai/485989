export const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Migration', href: '#migration' },
  { label: 'Fonctionnalités', href: '#fonctionnalites' },
  { label: 'Processus', href: '#processus' },
  { label: 'Performance', href: '#performance' },
];

export const migrationSteps = [
  {
    version: 'Joomla 3',
    status: 'completed' as const,
    title: 'Audit & Analyse',
    description: 'Inventaire complet du contenu, des extensions et des templates existants.',
    progress: 100,
  },
  {
    version: 'Joomla 4',
    status: 'active' as const,
    title: 'Migration Initiale',
    description: 'Transfert des données et configuration des extensions compatibles.',
    progress: 72,
  },
  {
    version: 'Joomla 5',
    status: 'upcoming' as const,
    title: 'Optimisation',
    description: 'Mise à jour des templates et tests de performance avancés.',
    progress: 35,
  },
  {
    version: 'Joomla 6',
    status: 'upcoming' as const,
    title: 'Production Finale',
    description: 'Déploiement sécurisé avec redirections SEO et documentation complète.',
    progress: 10,
  },
];

export const features = [
  {
    title: 'Migration de Contenu',
    description: 'Transfert sécurisé de l\'ensemble des articles, médias et catégories vers les nouvelles versions.',
    icon: 'database',
  },
  {
    title: 'Extensions & Templates',
    description: 'Mise à jour et configuration des modules compatibles avec Joomla 4, 5 et 6.',
    icon: 'puzzle',
  },
  {
    title: 'Tests de Sécurité',
    description: 'Audits de vulnérabilités et validation des bonnes pratiques à chaque étape.',
    icon: 'shield',
  },
  {
    title: 'SEO & Redirections',
    description: 'Implémentation des redirections 301 pour préserver le référencement naturel.',
    icon: 'chart',
  },
  {
    title: 'Performance',
    description: 'Optimisation des temps de chargement et des Core Web Vitals sur chaque version.',
    icon: 'speed',
  },
  {
    title: 'Documentation',
    description: 'Suivi détaillé de chaque phase pour une maintenance simplifiée.',
    icon: 'doc',
  },
];

export const stats = [
  { value: 4, suffix: '', label: 'Versions Joomla', decimals: 0 },
  { value: 99.9, suffix: '%', label: 'Disponibilité cible', decimals: 1 },
  { value: 150, suffix: '+', label: 'Extensions auditées', decimals: 0 },
  { value: 3, suffix: 'x', label: 'Gain de performance', decimals: 0 },
];

export const processSteps = [
  {
    step: '01',
    title: 'Audit du Site',
    description: 'Analyse approfondie de l\'architecture Joomla 3 actuelle et identification des points critiques.',
  },
  {
    step: '02',
    title: 'Migration Joomla 4',
    description: 'Transfert des données avec vérification de compatibilité des extensions essentielles.',
  },
  {
    step: '03',
    title: 'Mise à Jour J5 & J6',
    description: 'Progression vers les versions les plus récentes avec tests de régression complets.',
  },
  {
    step: '04',
    title: 'Mise en Production',
    description: 'Déploiement final avec monitoring, redirections SEO et formation des équipes.',
  },
];

export const performanceData = [
  { label: 'Jan', j3: 45, j4: 62, j5: 78, j6: 92 },
  { label: 'Fév', j3: 48, j4: 65, j5: 80, j6: 94 },
  { label: 'Mar', j3: 42, j4: 68, j5: 83, j6: 96 },
  { label: 'Avr', j3: 50, j4: 70, j5: 85, j6: 97 },
  { label: 'Mai', j3: 47, j4: 72, j5: 88, j6: 98 },
  { label: 'Juin', j3: 44, j4: 75, j5: 90, j6: 99 },
];

export const footerLinks = {
  navigation: [
    { label: 'Accueil', href: '#accueil' },
    { label: 'Migration', href: '#migration' },
    { label: 'Fonctionnalités', href: '#fonctionnalites' },
    { label: 'Contact', href: '#contact' },
  ],
  legal: [
    { label: 'Mentions légales', href: '#' },
    { label: 'Politique de confidentialité', href: '#' },
    { label: 'CGU', href: '#' },
  ],
  social: [
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Twitter', href: 'https://twitter.com' },
    { label: 'GitHub', href: 'https://github.com' },
  ],
};
