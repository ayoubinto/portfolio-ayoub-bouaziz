import React from 'react';
import {
  FaFileInvoice, FaHeartbeat, FaBusAlt, FaBrain, FaChartBar, FaImages, FaCommentDots, FaRobot,
} from 'react-icons/fa';

// Illustration générée pour chaque projet (dégradé + icône + motif réseau).
// Si project.image est renseigné, la capture d'écran est affichée à la place.
const covers = {
  document: { icon: FaFileInvoice, from: '#1E3A8A', to: '#0EA5E9' },
  health: { icon: FaHeartbeat, from: '#9F1239', to: '#F97316' },
  vision: { icon: FaBusAlt, from: '#065F46', to: '#22D3EE' },
  brain: { icon: FaBrain, from: '#4C1D95', to: '#EC4899' },
  chart: { icon: FaChartBar, from: '#0F766E', to: '#84CC16' },
  image: { icon: FaImages, from: '#1E40AF', to: '#A855F7' },
  text: { icon: FaCommentDots, from: '#7C2D12', to: '#EAB308' },
};

export default function ProjectCover({ project, large = false }) {
  if (project.image) {
    return (
      <div className={`project-cover ${large ? 'project-cover--large' : ''}`}>
        <img src={project.image} alt={`Aperçu — ${project.title}`} loading="lazy" />
      </div>
    );
  }

  const { icon: Icon, from, to } = covers[project.cover] ?? { icon: FaRobot, from: '#0B2545', to: '#3D7DFF' };

  return (
    <div
      className={`project-cover ${large ? 'project-cover--large' : ''}`}
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      aria-hidden="true"
    >
      <svg className="project-cover__pattern" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice">
        <g stroke="#fff" strokeOpacity="0.18" strokeWidth="0.8">
          <line x1="20" y1="20" x2="70" y2="45" /><line x1="70" y1="45" x2="40" y2="95" />
          <line x1="70" y1="45" x2="140" y2="25" /><line x1="140" y1="25" x2="180" y2="70" />
          <line x1="140" y1="25" x2="120" y2="95" /><line x1="40" y1="95" x2="120" y2="95" />
          <line x1="120" y1="95" x2="180" y2="70" />
        </g>
        <g fill="#fff" fillOpacity="0.3">
          <circle cx="20" cy="20" r="2.5" /><circle cx="70" cy="45" r="3.5" /><circle cx="40" cy="95" r="2.5" />
          <circle cx="140" cy="25" r="3" /><circle cx="180" cy="70" r="2.5" /><circle cx="120" cy="95" r="3" />
        </g>
      </svg>
      <Icon className="project-cover__icon" />
    </div>
  );
}
