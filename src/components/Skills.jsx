import { motion } from 'framer-motion';
import { BiBrain, BiCodeAlt, BiGroup, BiPalette } from 'react-icons/bi';
import './Skills.css';

const SKILLS_DATA = [
  {
    icon: <BiCodeAlt />,
    title: 'Software Development',
    desc: 'Building functional, cross-platform solutions ranging from mobile applications to web and hardware integrations using Flutter, React, and IoT technologies.',
    delay: 0.08,
  },
  {
    icon: <BiBrain />,
    title: 'AI & Machine Learning',
    desc: 'Creating intelligent systems for real-world applications. Hands-on experience in Computer Vision and NLP using Python, TensorFlow, and ML Kit.',
    delay: 0.16,
  },
  {
    icon: <BiPalette />,
    title: 'Creative Production',
    desc: 'Passion for visual storytelling. Experience in video and photography production, combining creative direction with technical skills.',
    delay: 0.24,
  },
  {
    icon: <BiGroup />,
    title: 'Teamwork & Leadership',
    desc: 'Thriving in collaborative environments and delivering quality results under pressure, from hackathons to leading workshops.',
    delay: 0.32,
  },
];

const Skills = () => {
  return (
    <section className="skills page-section container" id="skills">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        My Arsenal
      </motion.h2>

      <div className="skills-grid">
        {SKILLS_DATA.map((skill) => (
          <motion.div
            key={skill.title}
            className="skill-card glass-panel"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: skill.delay }}
          >
            <div className="skill-icon-wrapper" aria-hidden="true">
              {skill.icon}
            </div>
            <h3 className="skill-title">{skill.title}</h3>
            <p className="skill-desc">{skill.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
