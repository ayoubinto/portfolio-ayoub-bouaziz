# Portfolio — Ayoub Bouaziz

Site portfolio personnel construit avec React (Vite), CSS pur (variables CSS
pour la palette et le mode clair/sombre) et react-icons.

## Installation

```bash
npm install
```

## Lancer en développement

```bash
npm run dev
```

## Construire pour la production

```bash
npm run build
```

Le résultat est généré dans le dossier `dist/`, prêt à être déployé
(Netlify, Vercel, GitHub Pages, etc.).

## Personnaliser le contenu

Toutes les informations personnelles ont été remplacées par des
placeholders (recherche "TODO" dans le code pour les retrouver
rapidement) :

- **CV** : dépose ton fichier PDF dans `public/assets/cv/` et adapte le
  nom dans `src/components/Hero.jsx`.
- **Email / LinkedIn / GitHub** : à remplacer dans `src/components/Hero.jsx`,
  `src/components/Contact.jsx` et `src/components/Footer.jsx`.
- **Compétences** : `src/data/skillsData.js`.
- **Projets** : `src/data/projectsData.js` (ajoute un objet pour un
  nouveau projet, la grille s'adapte automatiquement).
- **Expériences** : `src/data/experienceData.js`.
- **Formation** : `src/components/Education.jsx` (école et dates).

## Mode clair / sombre

Géré par `src/context/ThemeContext.jsx` : la préférence est mémorisée
dans le `localStorage` du navigateur et respecte la préférence système
au premier chargement.

## Formulaire de contact

Le formulaire de `src/components/Contact.jsx` ne fait, par défaut,
qu'afficher les données dans la console. Branche un vrai service
d'envoi (API perso, EmailJS, Formspree...) dans la fonction
`handleSubmit`.
