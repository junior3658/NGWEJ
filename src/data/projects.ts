export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  featured: boolean;
  accentColor: string;
  image?: string;
  problem: string;
  objective: string;
  architecture: string;
  technologies: string[];
  features: string[];
  status: 'Production' | 'Hackathon' | 'En développement' | 'Prototype actif';
  githubUrl?: string;
  liveUrl?: string;
  metrics?: { label: string; value: string }[];
}

export const projectsData: Project[] = [
  {
    id: "kashflow",
    title: "KASHFLOW",
    subtitle: "Financial Orchestration & Intelligent Wallet",
    category: "FinTech & Web3",
    featured: true,
    accentColor: "from-blue-600 to-indigo-900",
    image: "/assets/aistudio/Capture_d__cran__658__8a19b524.png",
    problem: "La fragmentation des flux financiers entre monnaie mobile, comptes bancaires traditionnels et actifs numériques complique la gestion quotidienne des utilisateurs.",
    objective: "Créer une solution financière unifiée intégrant des mécanismes de portefeuille numérique, de paiements globaux, de conversion de devises et de transactions sécurisées.",
    architecture: "Architecture orientée services avec API Gateway, backend sécurisé et interface web ultra-réactive inspirée des standards Awwwards.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Python / FastAPI", "SQLite"],
    features: [
      "Tableau de bord financier unifié en temps réel",
      "Passerelle multi-devises (Mobile Money, PayPal, Stablecoins)",
      "Analyse intelligente des dépenses et prédictions budgétaires",
      "Sécurité multicouche et chiffrement des transactions"
    ],
    status: "Hackathon",
    githubUrl: "https://github.com/junior3658",
    metrics: [
      { label: "Latence API", value: "< 120ms" },
      { label: "Sécurité", value: "SSL / 2FA" }
    ]
  },
  {
    id: "snipr-rdc",
    title: "SNIPR RDC",
    subtitle: "Système Intelligent de Prédiction et de Prévention des Risques",
    category: "Intelligence Artificielle & Data",
    featured: true,
    accentColor: "from-rose-600 to-amber-900",
    image: "/assets/aistudio/image_ccab119e.png",
    problem: "Le manque d'outils analytiques centralisés pour anticiper et cartographier les zones de risques et d'incidents en République démocratique du Congo.",
    objective: "Développer un système intelligent de modélisation prédictive et de cartographie interactive pour l'aide à la décision stratégique.",
    architecture: "Pipeline de Machine Learning (Scikit-learn) couplé à un backend Python et un dashboard cartographique interactif.",
    technologies: ["Python", "Scikit-learn", "Flask", "PostgreSQL", "Tailwind CSS", "Leaflet GIS"],
    features: [
      "Modélisation prédictive des zones sensibles basée sur l'historique",
      "Cartographie interactive en temps réel des incidents",
      "Génération automatique de rapports d'alerte pour les autorités",
      "Tableaux de bord analytiques multicritères"
    ],
    status: "Prototype actif",
    githubUrl: "https://github.com/junior3658",
    metrics: [
      { label: "Précision Modèle", value: "89.4%" },
      { label: "Indicateurs", value: "24+ suivis" }
    ]
  },
  {
    id: "orient-plus",
    title: "ORIENT'PLUS",
    subtitle: "Plateforme Intelligente d'Orientation Académique & School Management",
    category: "EdTech & IA",
    featured: true,
    accentColor: "from-emerald-600 to-teal-900",
    image: "/assets/aistudio/oreint_plus_55ce7859.png",
    problem: "La difficulté pour les nouveaux diplômés et étudiants de choisir un cursus universitaire aligné sur leurs aptitudes et les besoins du marché.",
    objective: "Fournir un système de recommandation intelligent basé sur l'évaluation des compétences et la classification des profils académiques.",
    architecture: "Application web full-stack avec algorithme de suggestion par similarité et questionnaires dynamiques.",
    technologies: ["Python", "Flask", "Scikit-learn", "SQLite", "Tailwind CSS"],
    features: [
      "Questionnaire d'évaluation psychométrique et technique",
      "Algorithme de recommandation de filières d'études sur mesure",
      "Statistiques d'employabilité et débouchés par domaine",
      "Espace administrateur pour la mise à jour des cursus"
    ],
    status: "Production",
    githubUrl: "https://github.com/junior3658",
    metrics: [
      { label: "Filières référencées", value: "45+" },
      { label: "Taux de satisfaction", value: "94%" }
    ]
  },
  {
    id: "eny-pdf-manager",
    title: "ENY PDF MANAGER",
    subtitle: "Gestion & Édition Intelligente de Documents PDF",
    category: "Productivité & Automatisation",
    featured: true,
    accentColor: "from-purple-600 to-slate-900",
    image: "/assets/aistudio/Eny_pdf_3cbb1d27.png",
    problem: "La complexité de manipuler, extraire et modifier par programmation des documents PDF complexes sans altérer leur structure.",
    objective: "Créer un outil web puissant d'automatisation et d'analyse documentaire assisté par intelligence artificielle.",
    architecture: "Backend Django modulaire combiné à la bibliothèque PyMuPDF et aux capacités d'analyse Gemini.",
    technologies: ["Python", "Django", "PyMuPDF", "SQLite", "Tailwind CSS", "Gemini API"],
    features: [
      "Importation et analyse structurelle instantanée de PDF",
      "Détection automatique de champs, tableaux et montants",
      "Modification ciblée et recalcul intelligent des données",
      "Conservation des originaux et gestion rigoureuse de l'historique"
    ],
    status: "En développement",
    githubUrl: "https://github.com/junior3658",
    metrics: [
      { label: "Vitesse d'analyse", value: "< 1.5s" },
      { label: "Formats", value: "PDF / Docx" }
    ]
  },
  {
    id: "sos-connect",
    title: "SOS CONNECT",
    subtitle: "Coordination et Gestion des Interventions d'Urgence",
    category: "CivicTech & Santé",
    featured: true,
    accentColor: "from-red-600 to-zinc-900",
    image: "/assets/aistudio/Capture_d__cran__745__5caa39b3.png",
    problem: "Les délais de coordination lors d'urgences médicales ou sécuritaires dus à l'absence d'une plateforme unifiée de signalement.",
    objective: "Mettre en relation rapide les citoyens en détresse et les services d'intervention d'urgence avec un suivi en temps réel.",
    architecture: "Plateforme web hautement disponible avec journalisation des alertes et gestion des équipes d'intervention sur le terrain.",
    technologies: ["React", "TypeScript", "Node.js", "Express", "Tailwind CSS"],
    features: [
      "Portail citoyen pour signalement d'urgence géo-localisé",
      "Tableau de bord opérationnel pour les équipes de secours",
      "Fiches réflexes et protocoles d'intervention intégrés",
      "Planification des gardes et gestion des effectifs"
    ],
    status: "Production",
    githubUrl: "https://github.com/junior3658",
    metrics: [
      { label: "Temps de réponse", value: "Optimisé" },
      { label: "Disponibilité", value: "99.9%" }
    ]
  },
  {
    id: "pierrette-mode",
    title: "PIERRETTE MODE",
    subtitle: "E-commerce de Mode Féminine & Backoffice",
    category: "E-commerce & Retail",
    featured: false,
    accentColor: "from-pink-600 to-purple-900",
    image: "/assets/aistudio/pierret_mode_46659548.png",
    problem: "Le besoin d'une vitrine e-commerce élégante et d'un backoffice intuitif pour la gestion d'une marque de mode.",
    objective: "Concevoir une expérience d'achat fluide, un catalogue immersif et un panneau d'administration complet.",
    architecture: "Architecture e-commerce moderne avec catalogue synchronisé et tunnel de commande optimisé.",
    technologies: ["JavaScript", "React", "Tailwind CSS", "SQLite", "Node.js"],
    features: [
      "Catalogue produits haute définition avec filtres dynamiques",
      "Panneau d'administration complet pour la gestion des stocks",
      "Parcours d'achat simplifié et intégration WhatsApp direct",
      "Design épuré axé sur l'esthétique de la mode"
    ],
    status: "Production",
    githubUrl: "https://github.com/junior3658",
    metrics: [
      { label: "Conversion", value: "+35%" },
      { label: "Catalogue", value: "Synchronisé" }
    ]
  },
  {
    id: "nova-ai-circuit",
    title: "NOVA AI CIRCUIT DESIGNER",
    subtitle: "Conception Électronique Assistée par Langage Naturel",
    category: "Edge AI & Robotique",
    featured: true,
    accentColor: "from-amber-500 to-neutral-900",
    image: "/assets/aistudio/Capture_d__cran__553__1febf015.png",
    problem: "La barrière technique dans la conception de schémas de circuits électroniques pour les étudiants et passionnés de robotique.",
    objective: "Permettre de décrire un circuit électronique en langage naturel et d'assister sa génération et sa vérification structurelle.",
    architecture: "Moteur d'interprétation NLP couplé à un éditeur de schémas interactif 2D/3D.",
    technologies: ["Python", "FastAPI", "React", "Three.js", "Tailwind CSS"],
    features: [
      "Traduction de descriptions textuelles en schémas de circuits",
      "Vérification électrique et détection automatique d'erreurs de brochage",
      "Visualisation 3D interactive des composants et assemblages",
      "Exportation des nomenclatures (BOM) et guides de câblage"
    ],
    status: "En développement",
    githubUrl: "https://github.com/junior3658",
    metrics: [
      { label: "Composants", value: "120+" },
      { label: "Validation", value: "Temps réel" }
    ]
  },
  {
    id: "upl-campus-systems",
    title: "UPL CAMPUS SYSTEMS",
    subtitle: "Outils Numériques & Administration Académique",
    category: "Logiciel Institutionnel",
    featured: false,
    accentColor: "from-cyan-600 to-blue-950",
    image: "/assets/aistudio/Capture_d__cran__284__de9d08f5.png",
    problem: "L'optimisation des flux administratifs et des portails d'information au sein de l'Université Protestante de Lubumbashi.",
    objective: "Moderniser les interfaces de consultation et automatiser la gestion des processus académiques.",
    architecture: "Système modulaire web sécurisé avec rôles utilisateurs et tableaux de bord décisionnels.",
    technologies: ["PHP", "JavaScript", "MySQL", "Tailwind CSS", "Linux"],
    features: [
      "Portails de gouvernance et organigrammes interactifs",
      "Gestion des votes et processus électoraux académiques",
      "Vox Academia : espace de publication et d'annonces",
      "Sécurité renforcée et authentification par rôles"
    ],
    status: "Production",
    githubUrl: "https://github.com/junior3658",
    metrics: [
      { label: "Utilisateurs", value: "1000+" },
      { label: "Fiabilité", value: "Élevée" }
    ]
  }
];
