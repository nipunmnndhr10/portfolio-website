import { useState } from 'react';
import { m } from 'framer-motion';
import {
  BiCheckCircle,
  BiEnvelope,
  BiErrorCircle,
  BiLogoGithub,
  BiLogoInstagram,
  BiLogoLinkedin,
  BiSend,
} from 'react-icons/bi';
import './Contact.css';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mqenavre';

const Contact = () => {
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('submitting');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        form.reset();
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="contact page-section" id="contact">
      <div className="container contact-container">
        <m.div
          className="contact-info"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <h2 className="section-title contact-title">Get In Touch</h2>
          <p className="contact-subtitle">
            Have a project in mind? Want to collaborate? Or just want to say hello? I&apos;d love to hear from you.
          </p>

          <div className="contact-methods">
            <div className="method-item">
              <div className="method-icon-box" aria-hidden="true">
                <BiEnvelope className="method-icon" />
              </div>
              <div className="method-details">
                <span>Email</span>
                <a href="mailto:nipun.manandhar@gmail.com">nipun.manandhar@gmail.com</a>
              </div>
            </div>
          </div>

          <div className="contact-socials">
            <p>Connect with me</p>
            <div className="social-links">
              <a
                href="https://www.linkedin.com/in/nipun-manandhar-06a4a7226/"
                target="_blank"
                aria-label="LinkedIn"
                rel="noreferrer"
              >
                <BiLogoLinkedin />
              </a>
              <a
                href="https://www.instagram.com/nipunmn"
                target="_blank"
                aria-label="Instagram"
                rel="noreferrer"
              >
                <BiLogoInstagram />
              </a>
              <a
                href="https://github.com/nipunmnndhr10"
                target="_blank"
                aria-label="GitHub"
                rel="noreferrer"
              >
                <BiLogoGithub />
              </a>
            </div>
          </div>
        </m.div>

        <m.div
          className="contact-form-wrapper glass-panel"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.12 }}
        >
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <input
                type="text"
                name="name"
                id="name"
                placeholder=" "
                required
                disabled={status === 'submitting'}
              />
              <label htmlFor="name">Your Name</label>
              <div className="input-line" />
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                id="email"
                placeholder=" "
                required
                disabled={status === 'submitting'}
              />
              <label htmlFor="email">Your Email</label>
              <div className="input-line" />
            </div>

            <div className="form-group">
              <textarea
                name="message"
                id="message"
                rows="4"
                placeholder=" "
                required
                disabled={status === 'submitting'}
              />
              <label htmlFor="message">Your Message</label>
              <div className="input-line" />
            </div>

            <button type="submit" className="submit-btn" disabled={status === 'submitting'}>
              <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              <BiSend className="send-icon" aria-hidden="true" />
            </button>

            {status === 'success' && (
              <p className="form-feedback success" role="status">
                <BiCheckCircle aria-hidden="true" />
                <span>Message sent! Thanks for reaching out.</span>
              </p>
            )}

            {status === 'error' && (
              <p className="form-feedback error" role="alert">
                <BiErrorCircle aria-hidden="true" />
                <span>Couldn&apos;t send right now. Please email me directly instead.</span>
              </p>
            )}
          </form>
        </m.div>
      </div>

      <footer className="footer container">
        <p>&copy; {new Date().getFullYear()} Nipun Manandhar. All Rights Reserved.</p>
        <p className="footer-sub">Crafted with passion in Kathmandu, Nepal</p>
      </footer>
    </section>
  );
};

export default Contact;
