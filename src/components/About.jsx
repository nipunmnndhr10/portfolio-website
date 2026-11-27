import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section className="about page-section container" id="about">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        About Me
      </motion.h2>

      <div className="about-bento">
        <motion.div
          className="bento-card bio-card glass-panel"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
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
        </motion.div>

        <motion.div
          className="bento-card about-photo-card glass-panel"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <img src="/assets/img/about-prof.jpg" alt="Nipun Manandhar" className="profile-img" />
          <div className="photo-overlay">
            <span className="photo-name">Nipun Manandhar</span>
            <span className="location">Kathmandu, Nepal</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
