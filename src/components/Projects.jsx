import React, { useCallback, useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { projectsData, projectCategories } from '../data/projectsData.js';
import ProjectCard from './ProjectCard.jsx';
import ProjectModal from './ProjectModal.jsx';
import useScrollReveal from '../hooks/useScrollReveal.js';
import './Projects.css';

// Section Projets : projet phare + grille filtrable + fenêtre de détails.
// Les données viennent de src/data/projectsData.js.
export default function Projects() {
  const [ref, visible] = useScrollReveal({ threshold: 0.05 });
  const [filter, setFilter] = useState('Tous');
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const featured = projectsData.find((p) => p.featured);
  const others = projectsData.filter((p) => !p.featured);
  const showFeatured = featured && (filter === 'Tous' || featured.category === filter);
  const filtered = filter === 'Tous' ? others : others.filter((p) => p.category === filter);

  return (
    <section id="projets" className="projects">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <h2 className="section-title">Projets IA & Data</h2>
          <p className="section-subtitle">
            Machine Learning, Deep Learning, Computer Vision et Document AI — du modèle à l'application.
          </p>

          <div className="projects__filters" role="tablist" aria-label="Filtrer les projets">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                className={`projects__filter ${filter === cat ? 'is-active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {showFeatured && <ProjectCard project={featured} onOpen={setSelected} featured />}

          <div className="projects__grid">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} onOpen={setSelected} index={i} />
            ))}
          </div>

          <div className="projects__more">
            <a href="https://github.com/ayoubinto" target="_blank" rel="noreferrer" className="btn btn-outline">
              <FaGithub /> Voir tous mes dépôts GitHub
            </a>
          </div>
        </div>
      </div>

      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  );
}
