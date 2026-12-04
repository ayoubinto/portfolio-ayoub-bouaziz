import React, { useMemo } from 'react';
import { seededRandom, DIRS, toPath } from './circuitUtils.js';
import './circuit.css';

const W = 1440;
const H = 900;
const STEP = 30;

// Génère des pistes qui partent des bords et avancent vers l'intérieur
// en tournant à 45°, terminées par une pastille (pad).
function buildTraces(count, seed) {
  const rand = seededRandom(seed);
  const traces = [];

  for (let i = 0; i < count; i += 1) {
    const side = i % 4; // 0 gauche, 1 droite, 2 haut, 3 bas
    let x;
    let y;
    let dir;
    if (side === 0) { x = 0; y = STEP * Math.round((rand() * H) / STEP); dir = 0; }
    else if (side === 1) { x = W; y = STEP * Math.round((rand() * H) / STEP); dir = 4; }
    else if (side === 2) { x = STEP * Math.round((rand() * W) / STEP); y = 0; dir = 2; }
    else { x = STEP * Math.round((rand() * W) / STEP); y = H; dir = 6; }

    const points = [[x, y]];
    const segments = 2 + Math.floor(rand() * 4);
    for (let s = 0; s < segments; s += 1) {
      const len = STEP * (2 + Math.floor(rand() * 6));
      const [dx, dy] = DIRS[dir];
      x = Math.min(W - 10, Math.max(10, x + dx * len));
      y = Math.min(H - 10, Math.max(10, y + dy * len));
      points.push([x, y]);
      // virage de ±45°, en restant orienté vers l'intérieur
      const turn = rand() < 0.5 ? -1 : 1;
      const base = side === 0 ? 0 : side === 1 ? 4 : side === 2 ? 2 : 6;
      const next = (dir + turn + 8) % 8;
      const diff = Math.min((next - base + 8) % 8, (base - next + 8) % 8);
      dir = diff <= 1 ? next : base;
    }

    traces.push({
      d: toPath(points),
      end: points[points.length - 1],
      start: points[0],
      pulse: rand() < 0.65,
      dur: 3.5 + rand() * 4,
      delay: -rand() * 8,
    });
  }
  return traces;
}

// Petites puces décoratives réparties dans le fond.
function buildChips(seed) {
  const rand = seededRandom(seed);
  return Array.from({ length: 5 }, () => ({
    x: 120 + rand() * (W - 240),
    y: 100 + rand() * (H - 200),
    w: 40 + Math.floor(rand() * 3) * 14,
  }));
}

// Fond animé « circuit imprimé » de la section d'accueil.
export default function CircuitBackground() {
  const traces = useMemo(() => buildTraces(44, 2027), []);
  const chips = useMemo(() => buildChips(7), []);

  return (
    <svg className="circuit-bg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {/* Grille de points */}
      <defs>
        <pattern id="circuit-dots" width={STEP} height={STEP} patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" className="circuit-dot" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#circuit-dots)" />

      {/* Puces */}
      {chips.map((c, i) => (
        <g key={i} className="circuit-chip" transform={`translate(${c.x} ${c.y})`}>
          <rect x={-c.w / 2} y={-c.w / 2} width={c.w} height={c.w} rx="4" />
          {[-1, 0, 1].map((k) => (
            <React.Fragment key={k}>
              <line x1={k * (c.w / 4)} y1={-c.w / 2} x2={k * (c.w / 4)} y2={-c.w / 2 - 8} />
              <line x1={k * (c.w / 4)} y1={c.w / 2} x2={k * (c.w / 4)} y2={c.w / 2 + 8} />
              <line x1={-c.w / 2} y1={k * (c.w / 4)} x2={-c.w / 2 - 8} y2={k * (c.w / 4)} />
              <line x1={c.w / 2} y1={k * (c.w / 4)} x2={c.w / 2 + 8} y2={k * (c.w / 4)} />
            </React.Fragment>
          ))}
        </g>
      ))}

      {/* Pistes */}
      <g className="circuit-traces">
        {traces.map((t, i) => <path key={i} d={t.d} />)}
      </g>

      {/* Impulsions lumineuses qui parcourent les pistes */}
      <g className="circuit-pulses">
        {traces.filter((t) => t.pulse).map((t, i) => (
          <g key={i} style={{ '--dur': `${t.dur}s`, '--delay': `${t.delay}s` }}>
            <path d={t.d} pathLength="100" className="circuit-pulse-glow" />
            <path d={t.d} pathLength="100" className="circuit-pulse" />
          </g>
        ))}
      </g>

      {/* Pastilles en bout de piste */}
      <g className="circuit-pads">
        {traces.map((t, i) => (
          <circle
            key={i}
            cx={t.end[0]}
            cy={t.end[1]}
            r="4"
            className={t.pulse ? 'is-active' : ''}
            style={{ '--dur': `${t.dur}s`, '--delay': `${t.delay}s` }}
          />
        ))}
      </g>
    </svg>
  );
}
