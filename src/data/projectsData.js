// Projets IA & Data affichés dans la section Projets.
//
// Pour ajouter un projet : copie un objet et adapte-le.
// Champs :
//   category   : 'Machine Learning' | 'Deep Learning' | 'Computer Vision' | 'Document AI'
//   featured   : true pour le mettre en avant (grande carte en haut)
//   status     : 'Terminé' | 'En cours' | 'Prototype'
//   cover      : clé d'illustration ('document' | 'health' | 'vision' | 'brain' | 'chart' | 'image' | 'text')
//   image      : (optionnel) capture d'écran, ex. '/assets/projects/diabete/1.png'
//                → si renseigné, remplace l'illustration générée.
//   gallery    : (optionnel) graphiques ou captures affichés dans la fenêtre de détails,
//                ex. [{ src: '/assets/projects/xxx/1.webp', caption: 'Légende' }]
//   githubUrl / demoUrl : null si non disponible (le bouton est alors masqué).

export const projectCategories = [
  'Tous',
  'Machine Learning',
  'Deep Learning',
  'Computer Vision',
  'Document AI',
];

export const projectsData = [
  {
    id: 'ayo-tradeflow',
    title: 'AYO TradeFlow — Gestion intelligente Import-Export',
    category: 'Document AI',
    featured: true,
    status: 'Terminé',
    context: 'Stage PFE — STE EXPORTUNS · 2026',
    cover: 'document',
    image: null,
    summary:
      "Application d'aide à la décision pour les opérations Import-Export : extraction automatique de documents par OCR + LLM et prédiction des délais et risques de retard.",
    description:
      "Conception et développement d'une solution intelligente de gestion des opérations Import-Export. Le système extrait automatiquement les données de documents PDF, images et CSV grâce à l'OCR et à un LLM local (Ollama), puis utilise des modèles de Machine Learning pour anticiper les délais de livraison et les risques de retard, directement intégrés à l'application web.",
    highlights: [
      "Pipeline d'extraction de documents (PDF, images, CSV) par OCR (PaddleOCR, PyMuPDF) et LLM local (Ollama).",
      'Modèles Scikit-learn pour estimer les délais de livraison et le risque de retard.',
      'Application web complète : API Django REST Framework, interface React, base PostgreSQL.',
      '15 tests Pytest réussis et conteneurisation Docker.',
    ],
    metrics: [
      { value: 'OCR + LLM', label: 'Extraction de documents' },
      { value: '15', label: 'Tests Pytest réussis' },
      { value: 'Docker', label: 'Déploiement conteneurisé' },
    ],
    technologies: [
      'Python', 'Django REST Framework', 'React', 'PostgreSQL', 'Scikit-learn',
      'PaddleOCR', 'PyMuPDF', 'Ollama', 'Pytest', 'Docker',
    ],
    githubUrl: 'https://github.com/ayoubinto/Projet_I_E',
    demoUrl: null,
  },

  {
    id: 'diabetes-risk-prediction',
    title: 'Prédiction du risque de diabète',
    category: 'Machine Learning',
    featured: false,
    status: 'Terminé',
    context: 'Projet académique · équipe de 3',
    cover: 'health',
    image: null,
    summary:
      'Application web qui estime le risque de diabète à partir de données médicales, avec un modèle XGBoost servi par une API FastAPI.',
    description:
      "Prétraitement et analyse exploratoire des données médicales (glycémie, IMC, âge, pression artérielle…), comparaison de plusieurs modèles de classification puis sélection de XGBoost. Le modèle est exposé via une API REST FastAPI et consommé par une interface React qui permet de prédire et de visualiser les résultats.",
    highlights: [
      'Comparaison de Logistic Regression, Random Forest et XGBoost.',
      'XGBoost retenu : Accuracy 97,08 % et F1-score 80,84 %.',
      'API REST FastAPI + interface React avec visualisation des résultats.',
    ],
    metrics: [
      { value: '97,08 %', label: 'Accuracy' },
      { value: '80,84 %', label: 'F1-score' },
    ],
    technologies: ['Python', 'XGBoost', 'Scikit-learn', 'Pandas', 'NumPy', 'FastAPI', 'React'],
    githubUrl: 'https://github.com/ayoubinto/Projet-diagnostic-diabete',
    demoUrl: null,
  },

  {
    id: 'feature-selection-pca',
    title: 'Feature Selection vs PCA — Benchmark de réduction de dimension',
    category: 'Machine Learning',
    featured: false,
    status: 'Terminé',
    context: 'Projet Data Mining · 2026',
    cover: 'chart',
    image: null,
    summary:
      "Comparaison de la sélection de variables et de la PCA sur 5 classifieurs : 30 % de variables en moins pour une perte de F1 de seulement 1 point.",
    description:
      "Étude de l'impact de la réduction de dimension sur la classification de spams (jeu de données Spambase : 4 601 emails, 57 variables). Trois approches sont comparées — toutes les variables, sélection de variables et PCA — en termes de performance, de temps de calcul et d'interprétabilité. Les configurations sont choisies par validation croisée, puis évaluées une seule fois sur un jeu de test séparé. Conclusion : la sélection de variables conserve presque toute la performance tout en gardant des variables interprétables, alors que la PCA perd davantage.",
    highlights: [
      '5 classifieurs comparés (Logistic Regression, Random Forest, SVM, KNN, XGBoost) face à un modèle de référence naïf.',
      '4 méthodes de sélection (ANOVA, information mutuelle, RFE, importance Random Forest) et la PCA, testées à 10, 20 et 40 dimensions.',
      'Meilleur modèle : XGBoost avec les 57 variables — F1 0,950 et ROC AUC 0,992 sur le jeu de test.',
      'Avec 40 variables (−30 %) choisies par importance Random Forest, XGBoost garde un F1 de 0,939.',
      'La PCA à 40 composantes (87 % de variance expliquée) descend à un F1 de 0,918 et rend les variables non interprétables.',
      "Analyse exploratoire complète : distribution des classes, corrélations, valeurs aberrantes et variance expliquée.",
    ],
    metrics: [
      { value: '−30 %', label: 'Variables (57 → 40)' },
      { value: '0,939', label: 'F1 après sélection' },
      { value: '0,918', label: 'F1 avec la PCA' },
    ],
    gallery: [
      { src: '/assets/projects/feature-selection-pca/f1-score.webp', caption: 'F1-score sur le jeu de test : toutes les variables, sélection de variables et PCA' },
      { src: '/assets/projects/feature-selection-pca/dimensions.webp', caption: 'Nombre de dimensions retenues pour chaque modèle' },
      { src: '/assets/projects/feature-selection-pca/variance-pca.webp', caption: 'PCA : variance expliquée cumulée selon le nombre de composantes' },
    ],
    technologies: ['Python', 'Scikit-learn', 'XGBoost', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    githubUrl: 'https://github.com/ayoubinto/feature-selection-pca-benchmark',
    demoUrl: null,
  },

  {
    id: 'public-transport-recognition',
    title: 'Reconnaissance des transports publics',
    category: 'Computer Vision',
    featured: false,
    status: 'Prototype',
    context: 'Projet universitaire · 2026',
    cover: 'vision',
    image: null,
    summary:
      "Détection de véhicules et de panneaux, classification Bus / Métro / Tram et lecture des numéros de ligne par OCR, dans une application Streamlit.",
    description:
      "Prototype de vision par ordinateur : préparation de trois jeux de données (sans fuite entre train / validation / test), traitements OpenCV, entraînement de détecteurs YOLOv8n, classification Bus / Métro / Tram et OCR des panneaux pour extraire les numéros de ligne. Une application Streamlit locale affiche les détections, les étapes OpenCV et un export JSON.",
    highlights: [
      'Trois détecteurs YOLOv8n entraînés (véhicules, panneaux de ligne, arrêts).',
      'OCR des panneaux avec EasyOCR et benchmark (taux exact, CER).',
      'Pipeline évalué séparément en localisation (IoU ≥ 0,5) et en lecture.',
      'Application Streamlit fonctionnant hors ligne sur CPU, avec tests unitaires.',
    ],
    metrics: [
      { value: 'YOLOv8n', label: 'Détection d’objets' },
      { value: '3', label: 'Jeux de données préparés' },
    ],
    technologies: ['Python', 'PyTorch', 'YOLOv8', 'OpenCV', 'EasyOCR', 'Streamlit'],
    githubUrl: 'https://github.com/ayoubinto/Projet9-Reconnaissance-Transports',
    demoUrl: null,
  },

  {
    id: 'transformer-from-scratch',
    title: 'Architecture Transformer from scratch',
    category: 'Deep Learning',
    featured: false,
    status: 'En cours',
    context: 'Projet personnel',
    cover: 'brain',
    image: null,
    summary:
      "Implémentation progressive des composants d'un Transformer avec PyTorch pour comprendre en profondeur les mécanismes d'attention.",
    description:
      "Conception et implémentation, pas à pas, des composants d'une architecture Transformer avec PyTorch afin d'étudier les mécanismes d'attention et le traitement des séquences.",
    highlights: [
      'Self-Attention et Multi-Head Attention implémentées et validées numériquement.',
      'Vérification des dimensions des tenseurs et des projections Query, Key, Value.',
      'Étude des connexions résiduelles, de la Layer Normalization et du Feed-Forward Network.',
    ],
    metrics: [],
    technologies: ['Python', 'PyTorch'],
    githubUrl: null,
    demoUrl: null,
  },

  {
    id: 'cifar10-cnn',
    title: "Classification d'images CIFAR-10",
    category: 'Deep Learning',
    featured: false,
    status: 'Terminé',
    context: 'Projet académique',
    cover: 'image',
    image: null,
    summary: "Réseau de neurones convolutif (CNN) pour classer les images CIFAR-10 en 10 catégories.",
    description:
      "Conception et entraînement d'un réseau de neurones convolutif avec TensorFlow / Keras pour la classification des 10 classes du jeu de données CIFAR-10.",
    highlights: ['CNN construit avec TensorFlow / Keras.', 'F1-score de 70,1 % sur le jeu de test.'],
    metrics: [{ value: '70,1 %', label: 'F1-score' }],
    technologies: ['Python', 'TensorFlow', 'Keras', 'CNN'],
    githubUrl: null,
    demoUrl: null,
  },

  {
    id: 'imdb-sentiment',
    title: 'Analyse de sentiments IMDB',
    category: 'Deep Learning',
    featured: false,
    status: 'Terminé',
    context: 'Projet académique',
    cover: 'text',
    image: null,
    summary: 'Classification de critiques de films (positif / négatif) avec des réseaux récurrents RNN, LSTM et GRU.',
    description:
      "Comparaison de plusieurs architectures récurrentes (RNN simple, LSTM, GRU) pour l'analyse de sentiments sur les critiques de films du jeu de données IMDB.",
    highlights: ['Comparaison RNN / LSTM / GRU.', 'Traitement de séquences de texte (tokenisation, embeddings).'],
    metrics: [],
    technologies: ['Python', 'TensorFlow', 'Keras', 'RNN', 'LSTM', 'GRU'],
    githubUrl: null,
    demoUrl: null,
  },
];
