export interface Skill {
  name: string;
  category: 'Développement' | 'Bases de données' | 'Intelligence Artificielle' | 'Outils & Ingénierie';
  level: number; // percentage
  description: string;
  iconName: string;
}

export const skillsData: Skill[] = [
  // Développement
  {
    name: "Python",
    category: "Développement",
    level: 92,
    description: "Langage central pour le Machine Learning, le backend (Django/Flask/FastAPI) et l'automatisation.",
    iconName: "FileCode"
  },
  {
    name: "JavaScript / TypeScript",
    category: "Développement",
    level: 88,
    description: "Développement web moderne interactif, applications React performantes et typage statique.",
    iconName: "Code2"
  },
  {
    name: "React",
    category: "Développement",
    level: 90,
    description: "Création d'interfaces utilisateur dynamiques, composants réutilisables et expériences immersives.",
    iconName: "Layers"
  },
  {
    name: "Django & Flask",
    category: "Développement",
    level: 86,
    description: "Architecture backend robuste, ORM puissant, API RESTful et applications modulaires.",
    iconName: "Server"
  },
  {
    name: "PHP & Laravel",
    category: "Développement",
    level: 80,
    description: "Développement web d'applications d'entreprise et plateformes institutionnelles.",
    iconName: "Globe"
  },
  {
    name: "FastAPI",
    category: "Développement",
    level: 85,
    description: "APIs ultra-rapides et documentées automatiquement pour les services IA et microservices.",
    iconName: "Zap"
  },
  {
    name: "HTML / CSS & Tailwind",
    category: "Développement",
    level: 94,
    description: "Intégration responsive pixel-perfect, design systems et animations fluides.",
    iconName: "Palette"
  },

  // Bases de données
  {
    name: "PostgreSQL",
    category: "Bases de données",
    level: 85,
    description: "Gestion de bases de données relationnelles complexes, indexation et intégrité des données.",
    iconName: "Database"
  },
  {
    name: "MySQL",
    category: "Bases de données",
    level: 82,
    description: "Administration et optimisation de bases de données pour applications web et universitaires.",
    iconName: "HardDrive"
  },
  {
    name: "SQLite",
    category: "Bases de données",
    level: 90,
    description: "Stockage léger et embarqué pour applications mobiles, prototypes et services locaux.",
    iconName: "Database"
  },

  // Intelligence Artificielle
  {
    name: "Machine Learning",
    category: "Intelligence Artificielle",
    level: 88,
    description: "Algorithmes d'apprentissage supervisé et non supervisé, évaluation et optimisation des modèles.",
    iconName: "Brain"
  },
  {
    name: "Scikit-learn",
    category: "Intelligence Artificielle",
    level: 86,
    description: "Modélisation prédictive, classification, régression et pipelines de traitement de données.",
    iconName: "Cpu"
  },
  {
    name: "Feature Engineering",
    category: "Intelligence Artificielle",
    level: 84,
    description: "Extraction, transformation, normalisation et sélection de caractéristiques pertinentes pour les modèles.",
    iconName: "Binary"
  },
  {
    name: "Analyse de Données & Modélisation",
    category: "Intelligence Artificielle",
    level: 87,
    description: "Exploration statistique, visualisation et interprétation des insights pour l'aide à la décision.",
    iconName: "BarChart3"
  },

  // Outils & Ingénierie
  {
    name: "Git & GitHub",
    category: "Outils & Ingénierie",
    level: 90,
    description: "Contrôle de version collaboratif, workflows Git branching et gestion de projets open-source.",
    iconName: "GitBranch"
  },
  {
    name: "Docker",
    category: "Outils & Ingénierie",
    level: 78,
    description: "Containerisation d'applications et reproductibilité des environnements de développement.",
    iconName: "Box"
  },
  {
    name: "Linux & Systèmes",
    category: "Outils & Ingénierie",
    level: 85,
    description: "Administration système, scripts Bash et environnements de déploiement serveur.",
    iconName: "Terminal"
  },
  {
    name: "Architecture Logicielle",
    category: "Outils & Ingénierie",
    level: 86,
    description: "Conception modulaire, séparation des préoccupations et patterns de conception scalables.",
    iconName: "Workflow"
  },
  {
    name: "API REST & Intégrations",
    category: "Outils & Ingénierie",
    level: 90,
    description: "Conception, sécurisation et consommation d'APIs web standardisées.",
    iconName: "Network"
  }
];
