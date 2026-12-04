import React from 'react';
import './illustrations.css';

// Illustration animée pour la section Contact : un avion en papier
// qui vole au-dessus d'une enveloppe, avec une traînée en pointillés.
export default function PaperPlane() {
  return (
    <svg className="illu illu-contact" viewBox="0 0 320 200" role="img" aria-label="Illustration : message envoyé">
      <defs>
        <linearGradient id="pp-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3D7DFF" />
          <stop offset="1" stopColor="#7C5CFF" />
        </linearGradient>
      </defs>

      <circle className="illu-blob" cx="160" cy="110" r="80" fill="url(#pp-grad)" opacity="0.1" />

      {/* Traînée */}
      <path className="illu-trail" d="M40 170 C 90 160, 90 90, 150 100 S 230 70, 255 45" fill="none" />

      {/* Enveloppe */}
      <g className="illu-envelope">
        <rect x="40" y="128" width="88" height="58" rx="8" className="illu-card" />
        <path d="M44 134 l40 28 l40 -28" fill="none" className="illu-stroke" />
      </g>

      {/* Avion en papier */}
      <g className="illu-plane">
        <g transform="translate(240 20) rotate(-12)">
          <path d="M0 26 L60 0 L42 52 L28 36 Z" fill="url(#pp-grad)" />
          <path d="M28 36 L60 0 L22 30 Z" fill="#fff" opacity="0.35" />
          <path d="M22 30 L28 36 L24 46 Z" fill="#7C5CFF" />
        </g>
      </g>

      <circle className="illu-spark" cx="200" cy="160" r="4" style={{ '--d': '0.5s' }} />
      <circle className="illu-spark" cx="290" cy="110" r="3" style={{ '--d': '1.5s' }} />
    </svg>
  );
}
