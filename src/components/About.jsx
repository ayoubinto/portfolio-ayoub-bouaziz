import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal.js';
import AiWorkspace from './illustrations/AiWorkspace.jsx';
import './About.css';

// Courte présentation professionnelle.
export default function About() {
  const [ref, visible] = useScrollReveal();

  return (
    <section id="apropos" className="about">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <h2 className="section-title">À propos</h2>
          <p className="section-subtitle">Qui suis-je ?</p>

          <div className="about__grid">
          <div className="about__content card">
            <p>
              Étudiant ingénieur en Intelligence Artificielle & Big Data, je m'intéresse
              particulièrement à la Data Science, au Machine Learning et au Deep Learning,
              ainsi qu'à leur mise en application concrète dans des projets logiciels.
            </p>
            <p>
              J'aime concevoir des solutions complètes : de l'exploration et la modélisation
              des données jusqu'au développement d'applications web qui rendent ces modèles
              utilisables, que ce soit via des API robustes ou des interfaces claires et
              interactives.
            </p>
            <p>
              Curieux et rigoureux, je continue à approfondir mes compétences en développement
              backend et frontend pour être capable de porter un projet IA de bout en bout.
            </p>
          </div>
          <div className="about__illustration">
            <AiWorkspace />
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
