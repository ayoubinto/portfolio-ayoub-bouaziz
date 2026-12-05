import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { FaGithub, FaExternalLinkAlt, FaTimes, FaCheck, FaLock } from 'react-icons/fa';
import ProjectCover from './ProjectCover.jsx';

// Fenêtre de détails d'un projet. Fermeture : bouton ×, touche Échap ou clic sur le fond.
export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="modal__close" onClick={onClose} aria-label="Fermer">
          <FaTimes />
        </button>

        <ProjectCover project={project} large />

        <div className="modal__body">
          <div className="project-card__meta">
            <span className="project-card__category">{project.category}</span>
            <span className={`project-card__status status--${project.status === 'En cours' ? 'progress' : 'done'}`}>
              {project.status}
            </span>
          </div>

          <h3 id="modal-title" className="modal__title">{project.title}</h3>
          {project.context && <p className="modal__context">{project.context}</p>}

          <p className="modal__desc">{project.description}</p>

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

          <h4 className="modal__subtitle">Points clés</h4>
          <ul className="modal__highlights">
            {project.highlights.map((h) => (
              <li key={h}><FaCheck aria-hidden="true" /> {h}</li>
            ))}
          </ul>

          {project.gallery?.length > 0 && (
            <>
              <h4 className="modal__subtitle">Résultats</h4>
              <div className="modal__gallery">
                {project.gallery.map((img) => (
                  <figure key={img.src}>
                    <a href={img.src} target="_blank" rel="noreferrer" title="Ouvrir en grand">
                      <img src={img.src} alt={img.caption} loading="lazy" />
                    </a>
                    <figcaption>{img.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}

          <h4 className="modal__subtitle">Technologies</h4>
          <div className="project-card__tech">
            {project.technologies.map((tech) => (
              <span key={tech} className="project-card__badge">{tech}</span>
            ))}
          </div>

          <div className="project-card__actions modal__actions">
            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                <FaGithub /> Voir le code sur GitHub
              </a>
            ) : (
              <span className="modal__private"><FaLock /> Code non public pour le moment</span>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                <FaExternalLinkAlt /> Démo en ligne
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
