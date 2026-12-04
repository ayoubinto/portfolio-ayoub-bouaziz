import React from 'react';
import { experienceData } from '../data/experienceData.js';
import useScrollReveal from '../hooks/useScrollReveal.js';
import './Experience.css';

// Timeline des expériences, générée à partir de src/data/experienceData.js.
export default function Experience() {
  const [ref, visible] = useScrollReveal();

  return (
    <section id="experiences" className="experience">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <h2 className="section-title">Expériences</h2>
          <p className="section-subtitle">Stages et expériences professionnelles</p>

          <div className="timeline">
            {experienceData.map((exp, i) => (
              <div key={exp.id} className="timeline__item stagger-item stagger-item--left" style={{ '--i': i }}>
                <div className="timeline__dot" />
                <div className="timeline__content card">
                  <div className="timeline__header">
                    <h3>{exp.role}</h3>
                    <span className="timeline__period">{exp.period}</span>
                  </div>
                  <p className="timeline__company">{exp.company}</p>

                  <ul className="timeline__missions">
                    {exp.missions.map((mission, i) => (
                      <li key={i}>{mission}</li>
                    ))}
                  </ul>

                  <div className="timeline__tech">
                    {exp.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
