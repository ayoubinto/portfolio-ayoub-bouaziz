import React from 'react';
import { skillsData } from '../data/skillsData.js';
import useScrollReveal from '../hooks/useScrollReveal.js';
import './Skills.css';

// Affiche les compétences regroupées par catégorie (voir src/data/skillsData.js).
export default function Skills() {
  const [ref, visible] = useScrollReveal();

  return (
    <section id="competences" className="skills">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <h2 className="section-title">Compétences</h2>
          <p className="section-subtitle">Technologies et outils que j'utilise</p>

          <div className="skills__grid">
            {skillsData.map((group) => (
              <div key={group.category} className="skills__card card">
                <h3>{group.category}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
