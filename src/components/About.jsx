import { m } from 'framer-motion';
import './About.css';

const About = () => {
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

      <div className="about-bento">
        <m.div
          className="bento-card bio-card glass-panel"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          <div className="bio-content">
            <h3>Crafting Digital Experiences</h3>
            <p>
              I am a Computer Science student specializing in AI, focused on building intelligent systems
              that solve real-world problems. I have a strong foundation in AI and machine learning, with experience
              developing AI-driven applications using Python and Flutter.
            </p>
            <p>
              I also have strong capabilities in creative production, allowing me to build functional software systems
              while delivering visually engaging digital experiences. I value continuous learning, teamwork, and strong problem-solving.
            </p>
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
    </section>
  );
};

export default About;
