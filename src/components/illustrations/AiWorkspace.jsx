import React from 'react';
import './illustrations.css';

// Illustration animée « poste de travail IA » : ordinateur portable affichant
// un graphique qui se construit, un réseau de neurones, du code et un engrenage.
// Les couleurs suivent le thème (variables CSS) : rien à changer en mode sombre.
export default function AiWorkspace() {
  return (
    <svg className="illu illu-workspace" viewBox="0 0 420 340" role="img" aria-label="Illustration : poste de travail d'ingénieur IA">
      <defs>
        <linearGradient id="ws-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3D7DFF" />
          <stop offset="0.55" stopColor="#7C5CFF" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
      </defs>

      {/* Fond */}
      <circle className="illu-blob" cx="210" cy="175" r="140" fill="url(#ws-grad)" opacity="0.12" />
      <circle className="illu-orbit" cx="210" cy="175" r="158" fill="none" stroke="url(#ws-grad)" strokeWidth="1.5" strokeDasharray="4 10" opacity="0.5" />

      {/* Ordinateur portable */}
      <g className="illu-laptop">
        <rect x="95" y="95" width="230" height="150" rx="12" className="illu-device" />
        <rect x="107" y="107" width="206" height="126" rx="6" className="illu-screen" />
        {/* Barres du graphique */}
        <g className="illu-bars">
          <rect x="125" y="160" width="18" height="55" rx="3" style={{ '--d': '0s' }} />
          <rect x="151" y="140" width="18" height="75" rx="3" style={{ '--d': '0.15s' }} />
          <rect x="177" y="170" width="18" height="45" rx="3" style={{ '--d': '0.3s' }} />
          <rect x="203" y="125" width="18" height="90" rx="3" style={{ '--d': '0.45s' }} />
        </g>
        {/* Courbe d'apprentissage */}
        <polyline className="illu-curve" points="235,205 252,180 268,188 284,150 300,128" fill="none" />
        <circle className="illu-curve-dot" cx="300" cy="128" r="4" />
        <rect x="235" y="118" width="40" height="5" rx="2.5" className="illu-line" />
        <rect x="235" y="128" width="26" height="5" rx="2.5" className="illu-line" />
        {/* Socle */}
        <path d="M70 245 h280 l-14 16 h-252 z" className="illu-device" />
        <rect x="185" y="245" width="50" height="5" rx="2.5" className="illu-screen" />
      </g>

      {/* Carte réseau de neurones */}
      <g className="illu-float illu-float--1">
        <rect x="290" y="30" width="108" height="78" rx="12" className="illu-card" />
        <g className="illu-nn-lines">
          <line x1="310" y1="50" x2="344" y2="56" /><line x1="310" y1="50" x2="344" y2="82" />
          <line x1="310" y1="88" x2="344" y2="56" /><line x1="310" y1="88" x2="344" y2="82" />
          <line x1="344" y1="56" x2="378" y2="69" /><line x1="344" y1="82" x2="378" y2="69" />
        </g>
        <circle className="illu-nn-node" cx="310" cy="50" r="6" style={{ '--d': '0s' }} />
        <circle className="illu-nn-node" cx="310" cy="88" r="6" style={{ '--d': '0.3s' }} />
        <circle className="illu-nn-node" cx="344" cy="56" r="6" style={{ '--d': '0.6s' }} />
        <circle className="illu-nn-node" cx="344" cy="82" r="6" style={{ '--d': '0.9s' }} />
        <circle className="illu-nn-node illu-nn-node--out" cx="378" cy="69" r="7" style={{ '--d': '1.2s' }} />
      </g>

      {/* Carte code */}
      <g className="illu-float illu-float--2">
        <rect x="18" y="56" width="96" height="62" rx="12" className="illu-card" />
        <text x="34" y="96" className="illu-code">{'</>'}</text>
        <rect x="76" y="78" width="26" height="5" rx="2.5" className="illu-line" />
        <rect x="76" y="90" width="18" height="5" rx="2.5" className="illu-line" />
      </g>

      {/* Engrenage */}
      <g className="illu-float illu-float--3">
        <g className="illu-gear" transform="translate(52 268)">
          <circle r="18" className="illu-gear-body" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <rect key={a} x="-5" y="-27" width="10" height="11" rx="2" className="illu-gear-body" transform={`rotate(${a})`} />
          ))}
          <circle r="7" className="illu-screen" />
        </g>
      </g>

      {/* Étincelles */}
      <circle className="illu-spark" cx="370" cy="250" r="5" style={{ '--d': '0s' }} />
      <circle className="illu-spark" cx="130" cy="40" r="4" style={{ '--d': '1s' }} />
      <circle className="illu-spark" cx="395" cy="160" r="3" style={{ '--d': '2s' }} />
    </svg>
  );
}
