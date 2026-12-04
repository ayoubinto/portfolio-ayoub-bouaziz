import React, { useEffect, useRef, useState } from 'react';
import { FaLinkedin, FaGithub, FaDownload, FaArrowRight } from 'react-icons/fa';
import { profile } from '../data/profile.js';
import useCountUp from '../hooks/useCountUp.js';
import CircuitBackground from './circuit/CircuitBackground.jsx';
import CircuitRing from './circuit/CircuitRing.jsx';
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
  const sectionRef = useRef(null);
  const [onScreen, setOnScreen] = useState(true);

  // Met en pause les animations du circuit quand l'accueil n'est plus visible
  // (économise le processeur et la batterie pendant la lecture du reste du site).
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="accueil" ref={sectionRef} className={`hero ${onScreen ? '' : 'is-paused'}`}>
      <CircuitBackground />
      <div className="hero__glow hero__glow--1" aria-hidden="true" />
      <div className="hero__glow hero__glow--2" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__availability">
            <span className="hero__dot" /> {profile.availability}
          </span>

          <h1 className="hero__name">
            <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="hero__title">{profile.title}</p>
          <p className="hero__role">
            Conception de solutions en <span key={role} className="hero__role-word">{role}</span>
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
          <CircuitRing />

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
