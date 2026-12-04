import React from 'react';
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from 'react-icons/fa';
import ProjectCover from './ProjectCover.jsx';

// Carte d'un projet. "featured" = grande carte horizontale.
// Les boutons GitHub / Démo ne s'affichent que si le lien existe.
export default function ProjectCard({ project, onOpen, featured = false, index = 0 }) {
  const maxTech = featured ? 8 : 4;
  const extra = project.technologies.length - maxTech;

  return (
    <article
      className={`project-card card stagger-item ${featured ? 'project-card--featured' : ''}`}
      style={{ '--i': index }}
    >
      <button type="button" className="project-card__cover-btn" onClick={() => onOpen(project)} aria-label={`Voir les détails — ${project.title}`}>
        <ProjectCover project={project} large={featured} />
      </button>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__category">{project.category}</span>
          <span className={`project-card__status status--${project.status === 'En cours' ? 'progress' : 'done'}`}>
            {project.status}
          </span>
          {featured && <span className="project-card__featured-tag">★ Projet phare</span>}
        </div>

        <h3>{project.title}</h3>
        <p className="project-card__desc">{project.summary}</p>

        {project.metrics.length > 0 && (
          <div className="project-card__metrics">
            {project.metrics.map((m) => (
              <div key={m.label} className="project-card__metric">
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className="project-card__tech">
          {project.technologies.slice(0, maxTech).map((tech) => (
            <span key={tech} className="project-card__badge">{tech}</span>
          ))}
          {extra > 0 && <span className="project-card__badge project-card__badge--more">+{extra}</span>}
        </div>

        <div className="project-card__actions">
          <button type="button" className="btn btn-gradient" onClick={() => onOpen(project)}>
            Détails <FaArrowRight />
          </button>
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
              <FaGithub /> Code
            </a>
          )}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
              <FaExternalLinkAlt /> Démo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
