// Chaque objet représente un projet affiché dans la section Projets.
// Pour ajouter un nouveau projet, ajoute simplement un nouvel objet
// en respectant la même structure.

export const projectsData = [
  {
    id: 'diabetes-risk-prediction',

    title: 'Prédiction du risque de diabète par Machine Learning',

    description:
      "Conception et développement d’une application web intelligente permettant d’estimer le risque de diabète à partir de données médicales telles que la glycémie, l’IMC, l’âge et la pression artérielle. Préparation et analyse des données, comparaison de quatre modèles de Machine Learning, sélection de XGBoost selon les performances obtenues, puis intégration du modèle dans une API FastAPI et une interface React.",

    technologies: [
      'Python',
      'XGBoost',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'FastAPI',
      'React',
      'JavaScript',
      'Bootstrap',
      'Chart.js',
    ],

    githubUrl: null, // Ajouter le lien GitHub si le projet est publié
    detailsUrl: null,
  },

  {
    id: 'ayo-tradeflow',

    title: 'AYO TradeFlow — Gestion intelligente Import-Export',

    description:
      "Conception et développement d’une application web de gestion et d’aide à la décision pour les opérations Import-Export. Le système permet le suivi des opérations, l’extraction automatique de données depuis des fichiers PDF, images et CSV, ainsi que l’utilisation du Machine Learning pour l’estimation des délais et du risque de retard.",

    technologies: [
      'Python',
      'Django',
      'Django REST Framework',
      'React',
      'PostgreSQL',
      'Scikit-learn',
      'PaddleOCR',
      'PyMuPDF',
      'Ollama',
      'Pytest',
      'Docker',
      'Git/GitHub',
    ],

    githubUrl: null, // Ajouter le lien GitHub si le repository peut être rendu public
    detailsUrl: null,
  },

  {
    id: 'aviation-agency',

    title: 'Agence intermédiaire de l’aviation',

    description:
      "Développement d’une application web dédiée à la gestion des vols et des réservations avec intégration d’API externes. Mise en place de fonctionnalités de recherche et de réservation de vols, gestion des utilisateurs et suivi des transactions. Responsabilité principale : développement du Back-end, du Dashboard administrateur et du module de réservation.",

    technologies: [
      'PHP',
      'Laravel',
      'REST API',
      'MySQL',
    ],

    githubUrl: null,
    detailsUrl: null,
  },

  {
    id: 'realtime-messaging',

    title: 'Application de messagerie en temps réel',

    description:
      "Développement d’une application web de messagerie permettant la communication en temps réel entre utilisateurs. Développement de la gestion des comptes, de la logique de messagerie, de l’envoi et de la réception instantanée des messages via WebSocket ainsi que de la sécurisation des échanges.",

    technologies: [
      'Java EE',
      'WebSocket',
      'Servlet',
      'JSP',
      'MySQL',
      'HTML',
      'CSS',
      'JavaScript',
    ],

    githubUrl: null,
    detailsUrl: null,
  },

  {
    id: 'sportshop',

    title: 'SPORTSHOP — Site E-commerce',

    description:
      "Développement d’un site e-commerce permettant la gestion des produits, clients et commandes. Implémentation du catalogue, du panier, de la gestion des utilisateurs et du suivi des commandes, ainsi que d’un module de gestion des livreurs avec système de candidature et validation par l’administrateur. Responsabilité principale : développement de l’interface Front-end et intégration des fonctionnalités.",

    technologies: [
      'C#',
      'ASP.NET',
      'SQL Server',
      'HTML',
      'CSS',
      'JavaScript',
    ],

    githubUrl: null,
    detailsUrl: null,
  },
];