import React, { useState } from 'react';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import useScrollReveal from '../hooks/useScrollReveal.js';
import PaperPlane from './illustrations/PaperPlane.jsx';
import './Contact.css';

// Coordonnées + formulaire simple (nom, email, message).
// L'envoi réel (API, EmailJS, Formspree...) est à brancher dans handleSubmit.
export default function Contact() {
  const [ref, visible] = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO : brancher un vrai envoi (API, EmailJS, Formspree, etc.)
    console.log('Message envoyé :', form);
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">N'hésitez pas à me contacter</p>

          <div className="contact__grid">
            <div className="contact__info card">
              <div className="contact__illustration"><PaperPlane /></div>
              {/* TODO : remplace par ta vraie adresse email */}
              <a href="mailto:ton.email@example.com" className="contact__link">
                <FaEnvelope /> ayoubbouaziz33@example.com
              </a>
              {/* TODO : remplace par ton vrai lien LinkedIn */}
              <a href="https://linkedin.com/in/bouaziz2000/" target="_blank" rel="noreferrer" className="contact__link">
                <FaLinkedin /> LinkedIn
              </a>
              {/* TODO : remplace par ton vrai lien GitHub */}
              <a href="https://github.com/ayoubinto" target="_blank" rel="noreferrer" className="contact__link">
                <FaGithub /> GitHub
              </a>
            </div>

            <form className="contact__form card" onSubmit={handleSubmit}>
              <label>
                Nom
                <input type="text" name="name" value={form.name} onChange={handleChange} required />
              </label>
              <label>
                Email
                <input type="email" name="email" value={form.email} onChange={handleChange} required />
              </label>
              <label>
                Message
                <textarea name="message" rows="4" value={form.message} onChange={handleChange} required />
              </label>
              <button type="submit" className="btn btn-primary">Envoyer</button>
              {sent && <p className="contact__success">Merci, votre message a bien été enregistré !</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
