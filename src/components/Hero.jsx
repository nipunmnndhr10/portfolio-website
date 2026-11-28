import { useEffect, useState } from 'react';
import { m } from 'framer-motion';
import './Hero.css';

const HERO_PHRASES = [
  'Visual Storytelling',
  'Editing & Post-Production',
  'Web & Software Development',
  'AI & Machine Learning',
];

const Hero = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = HERO_PHRASES[phraseIndex];
    let delay = isDeleting ? 28 : 55;

    if (!isDeleting && charCount === currentPhrase.length) {
      delay = 1800;
    } else if (isDeleting && charCount === 0) {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < currentPhrase.length) {
        setCharCount((prev) => prev + 1);
      } else if (!isDeleting && charCount === currentPhrase.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % HERO_PHRASES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, phraseIndex]);

  const displayedText = HERO_PHRASES[phraseIndex].slice(0, charCount);

  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <video
          id="heroVideo"
          poster="/assets/vid/posters/hero-vid.webp"
          muted
          playsInline
          autoPlay
          loop
          preload="auto"
        >
          <source src="/assets/vid/hero-vid.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" />
      </div>

      <div className="hero-content container">
        <m.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="hero-name-container"
        >
          <h1 className="hero-name">Nipun</h1>
          <h1 className="hero-name italic">Manandhar</h1>
        </m.div>

        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.85 }}
          className="hero-fields"
        >
          <span className="typing-text">{displayedText}</span>
          <span className="cursor" aria-hidden="true">|</span>
        </m.div>
      </div>
    </section>
  );
};

export default Hero;
