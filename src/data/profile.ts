export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  techStack: string[];
}

export interface ProfileData {
  fullName: string;
  shortName: string;
  title: string;
  tagline: string;
  bio: string;
  location: string;
  education: string;
  field: string;
  philosophy: string;
  email: string;
  github: string;
  linkedin: string;
  experiences: ExperienceItem[];
  stats: {
    label: string;
    value: string;
  }[];
}

export const profileData: ProfileData = {
  fullName: "NGWEJ MULAP JUNIOR",
  shortName: "Junior Ngwej",
  title: "Ingénieur IA & Logiciel / Étudiant BAC 3 IA",
  tagline: "Concevoir des systèmes intelligents, de la rigueur mathématique au déploiement en production.",
  bio: "Étudiant en troisième année de Bachelor (BAC 3) spécialisé en Intelligence Artificielle à Lubumbashi, RDC. Je ne me limite pas à l'utilisation de bibliothèques : je cherche à comprendre les mathématiques, les architectures et les mécanismes internes des systèmes que je développe, de l'IA appliquée aux architectures backend et aux systèmes embarqués.",
  location: "Lubumbashi, République démocratique du Congo",
  education: "BAC 3 en Intelligence Artificielle",
  field: "Intelligence Artificielle, Machine Learning, Architecture Logicielle & Full Stack",
  philosophy: "« De la réflexion mathématique à l'architecture logicielle, bâtir des solutions technologiques robustes et à fort impact. »",
  email: "juniorngwej3@gmail.com",
  github: "https://github.com/junior3658",
  linkedin: "https://linkedin.com/in/junior-ngwej",
  stats: [
    { label: "Années d'expérience & Stages", value: "3 Ans" },
    { label: "Projets Majeurs Réalisés", value: "8+" },
    { label: "Domaines d'Expertise", value: "IA & Full Stack" },
    { label: "Localisation", value: "Lubumbashi, RDC" }
  ],
  experiences: [
    {
      id: "connexe-africa",
      role: "Développeur Logiciel & Stagiaire en Ingénierie",
      organization: "Connexe Africa",
      period: "2 Années consécutives",
      location: "Lubumbashi, RDC",
      description: "Participation active à la conception et au développement d'applications web et de solutions logicielles professionnelles.",
      achievements: [
        "Conception de modules backend robustes avec Python et Django/Flask.",
        "Optimisation des requêtes de bases de données relationnelles (PostgreSQL & SQLite).",
        "Collaboration au sein d'équipes pluridisciplinaires pour la livraison de projets clients."
      ],
      techStack: ["Python", "Django", "Flask", "PostgreSQL", "Git", "REST APIs"]
    },
    {
      id: "upl-it",
      role: "Développeur & Support au Service Informatique",
      organization: "UPL (Université Protestante de Lubumbashi)",
      period: "1 An",
      location: "Lubumbashi, RDC",
      description: "Gestion, amélioration et sécurisation des outils numériques académiques et des plateformes internes de l'université.",
      achievements: [
        "Maintenance et mise à niveau des plateformes web et des portails académiques.",
        "Automatisation des flux de données et assistance technique aux départements.",
        "Mise en place de bonnes pratiques de versioning et de sécurité."
      ],
      techStack: ["JavaScript", "PHP", "MySQL", "Linux", "Git", "System Administration"]
    }
  ]
};
