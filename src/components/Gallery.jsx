import { motion } from 'framer-motion';
import { BiLogoInstagram } from 'react-icons/bi';
import './Gallery.css';

const Gallery = () => {
  // Photos 1 through 10
  const photos = Array.from({ length: 10 }, (_, i) => `/assets/img/photographs/photo-${i + 1}.webp`);

  return (
    <section className="gallery container" id="photography">
      <div className="gallery-header">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Creative Works
        </motion.h2>
        <motion.p 
          className="gallery-subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Capturing since Day One
        </motion.p>
      </div>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <motion.a 
            href="https://www.instagram.com/nipunmn" 
            target="_blank" 
            rel="noopener noreferrer"
            key={index}
            className="photo-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
          >
            <img src={photo} alt={`Photography ${index + 1}`} loading="lazy" className="photo-img" />
            <div className="photo-hover-overlay">
              <BiLogoInstagram className="ig-icon" />
              <span>nipunmn</span>
            </div>
          </motion.a>
        ))}
      </div>

      <motion.div 
        className="video-showcase glass-panel"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <a 
          href="https://www.youtube.com/watch?v=9oNBSmktiyc" 
          target="_blank" 
          rel="noreferrer"
          className="video-link"
        >
          <video id="photoVideo" muted playsInline autoPlay loop preload="none">
            <source src="/assets/vid/mv_portfolio.mp4" type="video/mp4" />
          </video>
          <div className="video-caption">
            <h3>Urja - "Aaideu"</h3>
            <p>Music Video for Urja, 2024</p>
          </div>
        </a>
      </motion.div>
    </section>
  );
};

export default Gallery;
