import React from 'react';
import { projectsData } from '../data/projectsData.js';
import ProjectCard from './ProjectCard.jsx';
import useScrollReveal from '../hooks/useScrollReveal.js';
import './Projects.css';

// Liste les projets à partir de src/data/projectsData.js.
// Pour ajouter un projet : modifier uniquement ce fichier de données.
export default function Projects() {
  const [ref, visible] = useScrollReveal();

  return (
    <section id="projets" className="projects">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <h2 className="section-title">Projets</h2>
          <p className="section-subtitle">
            Une sélection de projets — la liste s'agrandit au fil du temps.
          </p>

          <div className="projects__grid">
            {projectsData.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
