import { motion } from 'framer-motion';
import { BiLinkExternal } from 'react-icons/bi';
import './Projects.css';

const PROJECTS_DATA = [
  {
    title: 'Hear2See',
    desc: 'AI mobile application that converts environmental sounds into instant visual and haptic alerts for the Deaf and Hard of Hearing community.',
    stack: 'Flutter • TensorFlow Lite • Real-time Audio Classification',
    highlight: 'Top 6 Finalist – AIDEA National AI Hackathon 2026',
    image: '/assets/img/projects/hear2see.png',
    link: 'https://github.com/nipunmnndhr10/Hear2See',
  },
  {
    title: 'TagVision',
    desc: 'Smart offline photo gallery app with on-device AI image tagging using Google ML Kit. Fully private with local SQLite storage and Firebase Auth.',
    stack: 'Flutter • Google ML Kit • SQLite • Firebase Auth',
    image: '/assets/img/projects/tagvis.png',
    link: 'https://github.com/nipunmnndhr10/TagVision',
  },
  {
    title: 'Face Recognition System',
    desc: 'Real-time face detection and recognition system built from first principles using dlib and OpenCV. Implemented HOG detector and 128D facial embeddings.',
    stack: 'Python • dlib • OpenCV • Computer Vision',
    image: '/assets/img/projects/face-recognition.png',
    link: 'https://github.com/nipunmnndhr10/FaceRecog_dlib',
  },
];

const Projects = () => {
  return (
    <section className="projects page-section container" id="projects">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        Featured Projects
      </motion.h2>

      <div className="projects-grid">
        {PROJECTS_DATA.map((project, index) => (
          <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            key={project.title}
            className="project-card glass-panel"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: index * 0.12 }}
          >
            <div className="project-image-wrapper">
              <img
                src={project.image}
                alt={project.title}
                className="project-image"
                loading="lazy"
              />
            </div>
            <div className="project-info">
              <div className="project-title-row">
                <h3>{project.title}</h3>
                <BiLinkExternal className="project-external-icon" aria-hidden="true" />
              </div>
              <p className="project-desc">{project.desc}</p>
              <div className="tech-stack">{project.stack}</div>
              {project.highlight && <p className="project-highlight">{project.highlight}</p>}
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Projects;
