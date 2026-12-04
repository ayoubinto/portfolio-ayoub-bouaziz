import React, { useState } from 'react';
import { FaGraduationCap } from 'react-icons/fa';
import useScrollReveal from '../hooks/useScrollReveal.js';
import './Education.css';

// Parcours académique. Logos dans public/assets/images/schools/.
// Si un logo est absent, l'icône de diplôme s'affiche à la place.
const educationData = [
  {
    degree: 'Diplôme d’Ingénieur d’État en Ingénierie des Systèmes Informatiques',
    detail: 'Spécialisation Intelligence Artificielle & Big Data',
    school: 'ISGA — Rabat',
    period: '2024 — Présent',
    logo: '/assets/images/schools/isga.png',
  },
  {
    degree: 'Diplôme de Technicien Spécialisé en Développement Informatique',
    detail: null,
    school: 'ESPEGIC — Tiflet',
    period: '2022 — 2024',
    logo: '/assets/images/schools/espegic.png',
  },
];

function SchoolLogo({ src, school }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="education__icon">
        <FaGraduationCap />
      </div>
    );
  }

  return (
    <div className="education__logo">
      <img src={src} alt={`Logo ${school}`} loading="lazy" onError={() => setFailed(true)} />
    </div>
  );
}

export default function Education() {
  const [ref, visible] = useScrollReveal();

  return (
    <section id="formation" className="education">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <h2 className="section-title">Formation</h2>
          <p className="section-subtitle">Parcours académique</p>

          {educationData.map((item) => (
            <div key={item.degree} className="education__card card">
              <SchoolLogo src={item.logo} school={item.school} />

              <div>
                <h3>{item.degree}</h3>
                {item.detail && <p className="education__detail">{item.detail}</p>}
                <p className="education__school">{item.school}</p>
                <p className="education__period">{item.period}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
