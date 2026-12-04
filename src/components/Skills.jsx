import React from 'react';
import {
  FaCode, FaBrain, FaServer, FaLaptopCode, FaDatabase, FaDocker, FaChartPie, FaProjectDiagram, FaCube,
} from 'react-icons/fa';
import { skillsData } from '../data/skillsData.js';
import useScrollReveal from '../hooks/useScrollReveal.js';
import './Skills.css';

// Icône associée à chaque catégorie (par défaut : FaCube).
const categoryIcons = {
  Langages: FaCode,
  'Data & Intelligence Artificielle': FaBrain,
  'Back-end': FaServer,
  'Front-end': FaLaptopCode,
  'Bases de données': FaDatabase,
  'DevOps & Tests': FaDocker,
  'Visualisation de données': FaChartPie,
  Modélisation: FaProjectDiagram,
};

// Affiche les compétences regroupées par catégorie (voir src/data/skillsData.js).
// Les cartes apparaissent en cascade au défilement.
export default function Skills() {
  const [ref, visible] = useScrollReveal();

  return (
    <section id="competences" className="skills">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <h2 className="section-title">Compétences</h2>
          <p className="section-subtitle">Technologies et outils que j'utilise</p>

          <div className="skills__grid">
            {skillsData.map((group, i) => {
              const Icon = categoryIcons[group.category] ?? FaCube;
              return (
                <div key={group.category} className="skills__card card stagger-item" style={{ '--i': i }}>
                  <div className="skills__head">
                    <span className="skills__icon"><Icon /></span>
                    <h3>{group.category}</h3>
                  </div>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
