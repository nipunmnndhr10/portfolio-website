import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import {
  BiCamera,
  BiCheckCircle,
  BiCodeAlt,
  BiEnvelope,
  BiErrorCircle,
  BiLogoGithub,
  BiLogoInstagram,
  BiLogoLinkedin,
  BiMoviePlay,
  BiSend,
} from 'react-icons/bi';
import './Contact.css';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mqenavre';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const FREELANCE_SERVICES = [
  {
    id: 'photo-video',
    icon: <BiCamera />,
    title: 'Photography & Videography',
    desc: 'Event coverage, brand shoots, creative visuals and video production.',
  },
  {
    id: 'web-dev',
    icon: <BiCodeAlt />,
    title: 'Website Development',
    desc: 'Personal portfolios, business websites and custom web experiences.',
  },
  {
    id: 'editing',
    icon: <BiMoviePlay />,
    title: 'Photo & Video Editing',
    desc: 'Photo retouching, video editing and post-production.',
  },
];

const SERVICE_SLIDE_MS = 3200;

const Contact = () => {
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [serviceIndex, setServiceIndex] = useState(0);
  const [isServicePaused, setIsServicePaused] = useState(false);

  useEffect(() => {
    if (isServicePaused) return undefined;
    const timer = window.setInterval(() => {
      setServiceIndex((prev) => (prev + 1) % FREELANCE_SERVICES.length);
    }, SERVICE_SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [isServicePaused]);

  const clearFeedback = () => {
    if (status !== 'idle' && status !== 'submitting') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name) {
      setStatus('error');
      setErrorMessage('Please enter your name.');
      return;
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address (e.g., name@example.com).');
      return;
    }

    if (!message) {
      setStatus('error');
      setErrorMessage('Please enter a message before sending.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        form.reset();
        setStatus('success');
        return;
      }

      const data = await response.json().catch(() => null);
      const serverErrors = Array.isArray(data?.errors)
        ? data.errors
          .map((err) => {
            if (err.field) {
              const fieldLabel = err.field.charAt(0).toUpperCase() + err.field.slice(1);
              return `${fieldLabel}: ${err.message}`;
            }
            return err.message;
          })
          .filter(Boolean)
          .join(' • ')
        : '';

      setStatus('error');
      setErrorMessage(
        serverErrors || 'Submission was rejected. Please check your details and try again.'
      );
    } catch {
      setStatus('error');
      setErrorMessage(
        'Network error — check your connection (or ad-blocker) or email me directly.'
      );
    }
  };

  const activeService = FREELANCE_SERVICES[serviceIndex];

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

          {/* Freelance services vertical slideshow */}
          <div
            className="freelance-services"
            onMouseEnter={() => setIsServicePaused(true)}
            onMouseLeave={() => setIsServicePaused(false)}
          >
            {/* <h3 className="freelance-heading">Available for freelance projects</h3> */}
            <span className="freelance-kicker">HERE&apos;S WHAT I OFFER</span>

            <div className="service-ticker-viewport" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={activeService.id}
                  className="service-slide"
                  initial={{ y: 26, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -26, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="service-slide-title">
                    <span className="service-slide-icon" aria-hidden="true">
                      {activeService.icon}
                    </span>
                    <h4>{activeService.title}</h4>
                  </div>
                  <p className="service-slide-desc">{activeService.desc}</p>
                </m.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Connect with me + Email below */}
          <div className="contact-socials">
            <p className="connect-label">Connect with me</p>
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
        </m.div>

        <m.div
          className="contact-form-wrapper glass-panel"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.12 }}
        >
          <form onSubmit={handleSubmit} noValidate className="contact-form">
            <div className="form-group">
              <input
                type="text"
                name="name"
                id="name"
                placeholder=" "
                required
                onChange={clearFeedback}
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
                onChange={clearFeedback}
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
                onChange={clearFeedback}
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
                <span>{errorMessage}</span>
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
