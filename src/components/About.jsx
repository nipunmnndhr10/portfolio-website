import { useState } from 'react';
import { m } from 'framer-motion';
import { BiRightArrowAlt } from 'react-icons/bi';
import './About.css';

const BioParagraphs = () => (
  <>
    <h3>More Than Just One Thing.</h3>
    <p>
      I&apos;m a Computer Science student, photographer, videographer, editor, developer, digital creator, and, above all, a learner.
      {' '}Computers and photography have always caught my attention. Even as a kid, I knew these were two things I&apos;d somehow find myself working around. Today, I enjoy exploring both worlds, experimenting with ideas, and getting involved in all sorts of cool stuff.
    </p>
    <p>
      I love working on projects independently, but I also enjoy contributing to different stages of bringing an idea to life. Whether it&apos;s brainstorming, developing, designing, capturing, or editing, I like being part of the bigger picture.
    </p>
    <p className="bio-quote">
      Jack of all trades, master of none, but often better than a master of one.
    </p>
    <p>
      Academically, I&apos;m pursuing a Bachelor&apos;s degree in Computer Science, specializing in Artificial Intelligence. I&apos;ve explored building intelligent systems and AI-driven applications using technologies like Python and Flutter.
    </p>
    <p>
      Beyond code, I enjoy capturing moments and creating engaging visuals through photography and videography.
      {' '}At the intersection of technology and creativity, I get to do what I enjoy most: learn, create, experiment, and build things.
    </p>
  </>
);

const About = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <section className="about page-section container" id="about">
      <m.h2
        className="section-title"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
      >
        About Me
      </m.h2>

      {/* Desktop layout (> 768px) — unchanged */}
      <div className="about-bento about-desktop">
        <m.div
          className="bento-card bio-card glass-panel"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          <div className="bio-content">
            <BioParagraphs />
          </div>
        </m.div>

        <m.div
          className="about-photo-shell"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.16 }}
        >
          <img
            src="/assets/img/about-prof-tint.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="about-photo-tint"
          />
          <div className="bento-card about-photo-card glass-panel">
            <img
              src="/assets/img/about-prof.webp"
              alt="Nipun Manandhar"
              loading="lazy"
              decoding="async"
              className="profile-img"
            />
            <div className="photo-overlay">
              <span className="photo-name">Nipun Manandhar</span>
              <span className="location">Kathmandu, Nepal</span>
            </div>
          </div>
        </m.div>
      </div>

      {/* Phone mode (<= 768px) — full 2:3 photo that flips to full bio card */}
      <div className="about-mobile-stage">
        <img
          src="/assets/img/about-prof-tint.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="about-mobile-tint"
        />

        <div className={`about-flip-inner ${isFlipped ? 'is-flipped' : ''}`}>
          {/* Front: Full original 2:3 portrait */}
          <div
            className="about-flip-face about-flip-front"
            onClick={() => setIsFlipped(true)}
            role="button"
            tabIndex={isFlipped ? -1 : 0}
            aria-hidden={isFlipped}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsFlipped(true);
              }
            }}
          >
            <img
              src="/assets/img/about-prof.webp"
              alt="Nipun Manandhar"
              loading="lazy"
              decoding="async"
              className="mobile-profile-img"
            />
            <div className="photo-overlay mobile-photo-overlay">
              <span className="mobile-teaser-title">More than just one thing</span>
              <span className="mobile-read-more">
                <span>Read more about me</span>
                <BiRightArrowAlt className="mobile-read-icon" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Back: Bio glass card (tap anywhere to flip back to photo) */}
          <div
            className="about-flip-face about-flip-back glass-panel"
            onClick={() => setIsFlipped(false)}
            role="button"
            tabIndex={isFlipped ? 0 : -1}
            aria-hidden={!isFlipped}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsFlipped(false);
              }
            }}
          >
            <div className="mobile-bio-scroll">
              <BioParagraphs />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
