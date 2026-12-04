import React, { useMemo } from 'react';
import { seededRandom, DIRS, toPath } from './circuitUtils.js';
import './circuit.css';

// Repère centré sur la photo : la bague de la photo a un rayon de 150 environ.
const SIZE = 600;
const R = 152;

// Pistes qui partent de la photo vers l'extérieur, comme les connexions d'une puce.
function buildRadialTraces(seed) {
  const rand = seededRandom(seed);
  const traces = [];
  const count = 16;

  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.15;
    let x = Math.cos(angle) * R;
    let y = Math.sin(angle) * R;
    const points = [[x, y]];

    // direction octilinéaire la plus proche de la direction radiale
    let dir = Math.round(((angle + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 4)) % 8;
    const segs = 2 + Math.floor(rand() * 2);
    for (let s = 0; s < segs; s += 1) {
      const len = 18 + rand() * 34;
      const [dx, dy] = DIRS[dir];
      const n = Math.hypot(dx, dy);
      x += (dx / n) * len;
      y += (dy / n) * len;
      points.push([x, y]);
      if (s === 0) dir = (dir + (rand() < 0.5 ? 1 : 7)) % 8; // virage à 45°
      else dir = Math.round(((Math.atan2(y, x) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 4)) % 8;
    }
    traces.push({
      d: toPath(points),
      end: points[points.length - 1],
      dur: 2.4 + rand() * 2.2,
      delay: -rand() * 5,
    });
  }
  return traces;
}

// Habillage « puce IA » autour de la photo : bague graduée, balayage radar,
// pistes de circuit et impulsions qui s'éloignent de la photo.
export default function CircuitRing() {
  const traces = useMemo(() => buildRadialTraces(42), []);

  return (
    <svg
      className="circuit-ring"
      viewBox={`${-SIZE / 2} ${-SIZE / 2} ${SIZE} ${SIZE}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ring-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#06B6D4" stopOpacity="0" />
          <stop offset="1" stopColor="#06B6D4" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Bague graduée qui tourne lentement */}
      <g className="ring-ticks">
        <circle r="180" fill="none" stroke="none" />
        {Array.from({ length: 72 }, (_, i) => {
          const a = (i / 72) * Math.PI * 2;
          const long = i % 6 === 0;
          const r1 = 168;
          const r2 = long ? 180 : 174;
          return (
            <line
              key={i}
              x1={Math.cos(a) * r1}
              y1={Math.sin(a) * r1}
              x2={Math.cos(a) * r2}
              y2={Math.sin(a) * r2}
              className={long ? 'is-long' : ''}
            />
          );
        })}
      </g>

      {/* Arc de balayage (effet « scan ») */}
      <g className="ring-sweep">
        <circle r="188" fill="none" stroke="none" />
        <path d="M 0 -188 A 188 188 0 0 1 162.8 -94" fill="none" stroke="url(#ring-sweep)" strokeWidth="3" strokeLinecap="round" />
      </g>
      <circle r="188" className="ring-orbit" />

      {/* Pistes */}
      <g className="circuit-traces circuit-traces--ring">
        {traces.map((t, i) => <path key={i} d={t.d} />)}
      </g>
      <g className="circuit-pulses circuit-pulses--ring">
        {traces.map((t, i) => (
          <g key={i} style={{ '--dur': `${t.dur}s`, '--delay': `${t.delay}s` }}>
            <path d={t.d} pathLength="100" className="circuit-pulse-glow" />
            <path d={t.d} pathLength="100" className="circuit-pulse" />
          </g>
        ))}
      </g>
      <g className="circuit-pads circuit-pads--ring">
        {traces.map((t, i) => (
          <circle
            key={i}
            cx={t.end[0]}
            cy={t.end[1]}
            r="4.5"
            className="is-active"
            style={{ '--dur': `${t.dur}s`, '--delay': `${t.delay}s` }}
          />
        ))}
      </g>
    </svg>
  );
}
