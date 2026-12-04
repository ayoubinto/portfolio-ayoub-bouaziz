import React, { useEffect, useState } from 'react';
import { FaLinkedin, FaGithub, FaDownload, FaArrowRight } from 'react-icons/fa';
import { profile } from '../data/profile.js';
import useCountUp from '../hooks/useCountUp.js';
import './Hero.css';

// Rotation des domaines affichés sous le titre.
function useRotatingWord(words, delay = 2200) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), delay);
    return () => clearInterval(id);
  }, [words, delay]);
  return words[index];
}

function Stat({ value, label }) {
  const display = useCountUp(value);
  return (
    <div className="hero__stat">
      <strong>{display}</strong>
      <span>{label}</span>
    </div>
  );
}

// Section d'accueil : photo, identité, accroche, actions principales et chiffres clés.
export default function Hero() {
  const role = useRotatingWord(profile.roles);

  return (
    <section id="accueil" className="hero">
      <div className="hero__glow hero__glow--1" aria-hidden="true" />
      <div className="hero__glow hero__glow--2" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__availability">
            <span className="hero__dot" /> {profile.availability}
          </span>

          <h1 className="hero__name">
            Bonjour, je suis <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="hero__title">{profile.title}</p>
          <p className="hero__role">
            Passionné par <span key={role} className="hero__role-word">{role}</span>
          </p>

          <div className="hero__actions">
            <a href="#projets" className="btn btn-gradient">
              Voir mes projets <FaArrowRight />
            </a>
            <a href={profile.cvUrl} className="btn btn-outline" download>
              <FaDownload /> Télécharger mon CV
            </a>
          </div>

          <div className="hero__bottom">
            <div className="hero__socials">
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
            </div>
            <div className="hero__stats">
              {profile.stats.map((s) => (
                <Stat key={s.label} value={s.value} label={s.label} />
              ))}
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <svg className="hero__network" viewBox="0 0 320 320" aria-hidden="true">
            <g className="network-lines">
              <line x1="30" y1="70" x2="160" y2="10" />
              <line x1="160" y1="10" x2="295" y2="80" />
              <line x1="295" y1="80" x2="300" y2="220" />
              <line x1="300" y1="220" x2="170" y2="310" />
              <line x1="170" y1="310" x2="25" y2="240" />
              <line x1="25" y1="240" x2="30" y2="70" />
            </g>
            <g className="network-nodes">
              <circle className="node node-1" cx="30" cy="70" r="6" />
              <circle className="node node-2" cx="160" cy="10" r="7" />
              <circle className="node node-3" cx="295" cy="80" r="5" />
              <circle className="node node-4" cx="300" cy="220" r="7" />
              <circle className="node node-5" cx="170" cy="310" r="6" />
              <circle className="node node-6" cx="25" cy="240" r="5" />
            </g>
          </svg>

          <div className="hero__photo-ring">
            <img src={profile.photo} alt={`Photo de ${profile.name}`} className="hero__photo" />
          </div>

          <span className="hero__chip hero__chip--1">🤖 IA & Big Data</span>
          <span className="hero__chip hero__chip--2">🎓 PFE 2027</span>
        </div>
      </div>
    </section>
  );
}
