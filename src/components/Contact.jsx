import React, { useState } from 'react';
import { FaEnvelope, FaLinkedin, FaGithub, FaPaperPlane } from 'react-icons/fa';
import { profile } from '../data/profile.js';
import useScrollReveal from '../hooks/useScrollReveal.js';
import PaperPlane from './illustrations/PaperPlane.jsx';
import './Contact.css';

// Adresse Formspree (https://formspree.io), ex. https://formspree.io/f/abcdwxyz
// À définir dans la variable d'environnement VITE_FORMSPREE_URL (fichier .env
// en local, et dans Vercel : Settings > Environment Variables).
// Sans cette variable, le formulaire ouvre la messagerie du visiteur (mailto).
const FORM_URL = import.meta.env.VITE_FORMSPREE_URL;

export default function Contact() {
  const [ref, visible] = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mailto | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const openMailClient = () => {
    const subject = `Contact portfolio — ${form.name}`;
    const body = `${form.message}\n\n${form.name}\n${form.email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('mailto');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!FORM_URL) {
      openMailClient();
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, _subject: `Contact portfolio — ${form.name}` }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">
            Une offre de stage PFE, une question ou un projet ? Écrivez-moi.
          </p>

          <div className="contact__grid">
            <div className="contact__info card">
              <div className="contact__illustration"><PaperPlane /></div>
              <a href={`mailto:${profile.email}`} className="contact__link">
                <FaEnvelope /> {profile.email}
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="contact__link">
                <FaLinkedin /> LinkedIn
              </a>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="contact__link">
                <FaGithub /> GitHub
              </a>
            </div>

            <form className="contact__form card" onSubmit={handleSubmit}>
              <label>
                Nom
                <input type="text" name="name" value={form.name} onChange={handleChange} required autoComplete="name" />
              </label>
              <label>
                Email
                <input type="email" name="email" value={form.email} onChange={handleChange} required autoComplete="email" />
              </label>
              <label>
                Message
                <textarea name="message" rows="5" value={form.message} onChange={handleChange} required />
              </label>
              <button type="submit" className="btn btn-gradient" disabled={status === 'sending'}>
                <FaPaperPlane /> {status === 'sending' ? 'Envoi en cours…' : 'Envoyer'}
              </button>

              <p className="contact__status" role="status" aria-live="polite">
                {status === 'sent' && <span className="is-success">Merci, votre message a bien été envoyé. Je vous réponds rapidement !</span>}
                {status === 'mailto' && (
                  <span>
                    Votre messagerie s'ouvre avec le message prêt à envoyer. Rien ne s'ouvre ? Écrivez-moi à{' '}
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                  </span>
                )}
                {status === 'error' && (
                  <span className="is-error">
                    L'envoi a échoué. Réessayez ou écrivez-moi directement à{' '}
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                  </span>
                )}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
