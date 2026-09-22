import React from 'react';
import { FaLinkedin, FaGithub, FaDownload } from 'react-icons/fa';
import './Hero.css';

// Section d'accueil : identité, accroche, actions principales
// et un motif graphique abstrait (nœuds reliés) évoquant l'IA / la data.
export default function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__name">Ayoub Bouaziz</h1>
          <p className="hero__title">
            Étudiant Ingénieur en Intelligence Artificielle & Big Data
          </p>
          <p className="hero__tagline">
            « Passionné par la Data Science, le Machine Learning et le Deep Learning »
          </p>

          <div className="hero__actions">
            <a href="#projets" className="btn btn-primary">
              Voir mes projets
            </a>
            {/* TODO : dépose ton CV dans public/assets/cv et adapte le nom du fichier si besoin */}
            <a href="/assets/cv/CV_Ayoub_Bouaziz.pdf" className="btn btn-outline" download>
              <FaDownload /> Télécharger mon CV
            </a>
          </div>

          {/* TODO : remplace ces deux liens par tes vrais profils */}
          <div className="hero__socials">
            <a href="https://www.linkedin.com/in/bouaziz2000/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="https://github.com/ayoubinto" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
          </div>
        </div>

        <div className="hero__graphic" aria-hidden="true">
  <svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg">

    <g className="network-lines">
      <line x1="60" y1="70" x2="160" y2="40" />
      <line x1="60" y1="70" x2="90" y2="160" />
      <line x1="160" y1="40" x2="250" y2="90" />
      <line x1="160" y1="40" x2="90" y2="160" />
      <line x1="250" y1="90" x2="220" y2="200" />
      <line x1="90" y1="160" x2="220" y2="200" />
      <line x1="90" y1="160" x2="130" y2="260" />
      <line x1="220" y1="200" x2="130" y2="260" />
    </g>

    <g className="network-nodes">
      <circle className="node node-1" cx="60" cy="70" r="6" />
      <circle className="node node-2" cx="160" cy="40" r="8" />
      <circle className="node node-3" cx="250" cy="90" r="5" />
      <circle className="node node-4" cx="90" cy="160" r="9" />
      <circle className="node node-5" cx="220" cy="200" r="6" />
      <circle className="node node-6" cx="130" cy="260" r="7" />
    </g>

  </svg>
</div>
      </div>
    </section>
  );
}
