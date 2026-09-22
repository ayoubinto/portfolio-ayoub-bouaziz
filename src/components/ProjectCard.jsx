import React from 'react';
import { FaGithub } from 'react-icons/fa';

// Carte réutilisable pour un projet : titre, description, technologies,
// bouton GitHub et bouton détails. Reçoit ses données via la prop "project".
export default function ProjectCard({ project }) {
  return (
    <article className="project-card card">
      <h3>{project.title}</h3>
      <p className="project-card__desc">{project.description}</p>

      <div className="project-card__tech">
        {project.technologies.map((tech) => (
          <span key={tech} className="project-card__badge">{tech}</span>
        ))}
      </div>

      <div className="project-card__actions">
        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
          <FaGithub /> Code
        </a>
        <a href={project.detailsUrl} className="btn btn-primary">
          Voir les détails
        </a>
      </div>
    </article>
  );
}
