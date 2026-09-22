import React from 'react';
import { FaGraduationCap } from 'react-icons/fa';
import useScrollReveal from '../hooks/useScrollReveal.js';
import './Education.css';

export default function Education() {
  const [ref, visible] = useScrollReveal();

  return (
    <section id="formation" className="education">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <h2 className="section-title">Formation</h2>
          <p className="section-subtitle">Parcours académique</p>

          {/* Diplôme d'Ingénieur d'État */}
          <div className="education__card card">
            <div className="education__icon">
              <FaGraduationCap />
            </div>

            <div>
              <h3>
                Diplôme d’Ingénieur d’État en Ingénierie des Systèmes
                Informatiques
              </h3>

              <p className="education__school">
                ISGA — Rabat
              </p>

              <p className="education__period">
                2024 — Présent
              </p>
            </div>
          </div>

          {/* Diplôme de Technicien Spécialisé */}
          <div className="education__card card">
            <div className="education__icon">
              <FaGraduationCap />
            </div>

            <div>
              <h3>
                Diplôme de Technicien Spécialisé en Développement Informatique
              </h3>

              <p className="education__school">
                ESPEGIC — Tiflet
              </p>

              <p className="education__period">
                2022 — 2024
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}