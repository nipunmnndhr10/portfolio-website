import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import {
  BiChevronLeft,
  BiChevronRight,
  BiLinkExternal,
  BiLogoInstagram,
} from 'react-icons/bi';
import { GALLERY_VIDEOS } from '../data/videos';
import './Gallery.css';

/* 3 balanced columns: each column has three 2:3 photos + one 4:5 photo (exact 5.75x column width height) */
const DESKTOP_COLUMNS = [
  [
    { id: 1, src: '/assets/img/photographs/photo-1.webp', ratio: '2 / 3' },
    { id: 2, src: '/assets/img/photographs/photo-2.webp', ratio: '4 / 5' },
    { id: 3, src: '/assets/img/photographs/photo-3.webp', ratio: '2 / 3' },
    { id: 4, src: '/assets/img/photographs/photo-4.webp', ratio: '2 / 3' },
  ],
  [
    { id: 5, src: '/assets/img/photographs/photo-5.webp', ratio: '2 / 3' },
    { id: 6, src: '/assets/img/photographs/photo-6.webp', ratio: '2 / 3' },
    { id: 7, src: '/assets/img/photographs/photo-7.webp', ratio: '4 / 5' },
    { id: 12, src: '/assets/img/photographs/photo-12.webp', ratio: '2 / 3' },
  ],
  [
    { id: 8, src: '/assets/img/photographs/photo-8.webp', ratio: '2 / 3' },
    { id: 9, src: '/assets/img/photographs/photo-9.webp', ratio: '2 / 3' },
    { id: 10, src: '/assets/img/photographs/photo-10.webp', ratio: '2 / 3' },
    { id: 11, src: '/assets/img/photographs/photo-11.webp', ratio: '4 / 5' },
  ],
];

const ALL_PHOTOS = DESKTOP_COLUMNS.flat();

const SLIDESHOW_INTERVAL_MS = 5500;
const ARROWS_HIDE_DELAY_MS = 2500;

const getColumnCount = () => {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth <= 560) return 1;
  if (window.innerWidth <= 900) return 2;
  return 3;
};

const Gallery = () => {
  const [columnCount, setColumnCount] = useState(getColumnCount);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [measuredRatios, setMeasuredRatios] = useState({});
  const [showArrows, setShowArrows] = useState(true);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isVideoInView, setIsVideoInView] = useState(false);
  const carouselRef = useRef(null);
  const touchStartX = useRef(null);
  const arrowsTimerRef = useRef(null);

  const totalVideos = GALLERY_VIDEOS.length;
  const activeVideo = GALLERY_VIDEOS[activeVideoIndex];
  const currentRatio =
    measuredRatios[activeVideo.id] || activeVideo.aspectRatio || 16 / 9;

  useEffect(() => {
    const handleResize = () => {
      setColumnCount(getColumnCount());
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  /* Defer Gallery video download until user scrolls near the showcase */
  useEffect(() => {
    const node = carouselRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldLoadVideo(true);
      setIsVideoInView(true);
      return undefined;
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShouldLoadVideo(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: '500px 0px' }
    );

    const viewObserver = new IntersectionObserver(
      (entries) => {
        setIsVideoInView(entries[0].isIntersecting);
      },
      { rootMargin: '100px 0px' }
    );

    preloadObserver.observe(node);
    viewObserver.observe(node);

    return () => {
      preloadObserver.disconnect();
      viewObserver.disconnect();
    };
  }, []);

  const revealArrowsTemporarily = useCallback(() => {
    setShowArrows(true);
    if (arrowsTimerRef.current) {
      window.clearTimeout(arrowsTimerRef.current);
    }
    arrowsTimerRef.current = window.setTimeout(() => {
      setShowArrows(false);
    }, ARROWS_HIDE_DELAY_MS);
  }, []);

  useEffect(() => {
    arrowsTimerRef.current = window.setTimeout(() => {
      setShowArrows(false);
    }, ARROWS_HIDE_DELAY_MS);
    return () => {
      if (arrowsTimerRef.current) {
        window.clearTimeout(arrowsTimerRef.current);
      }
    };
  }, []);

  /* Continuous auto-slideshow when in view; resets when slide changes */
  useEffect(() => {
    if (!isVideoInView) return undefined;
    const timer = window.setInterval(() => {
      setActiveVideoIndex((prev) => (prev + 1) % totalVideos);
    }, SLIDESHOW_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [activeVideoIndex, isVideoInView, totalVideos]);

  const goToPrev = () => {
    revealArrowsTemporarily();
    setActiveVideoIndex((prev) => (prev - 1 + totalVideos) % totalVideos);
  };

  const goToNext = () => {
    revealArrowsTemporarily();
    setActiveVideoIndex((prev) => (prev + 1) % totalVideos);
  };

  const handleVideoMetadata = (event) => {
    const { videoWidth, videoHeight } = event.currentTarget;
    if (videoWidth && videoHeight) {
      const ratio = videoWidth / videoHeight;
      setMeasuredRatios((prev) =>
        prev[activeVideo.id] === ratio ? prev : { ...prev, [activeVideo.id]: ratio }
      );
    }
  };

  const handleTouchStart = (event) => {
    revealArrowsTemporarily();
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 45) return;
    if (deltaX > 0) {
      goToPrev();
    } else {
      goToNext();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToNext();
    }
  };

  const renderedColumns =
    columnCount === 3
      ? DESKTOP_COLUMNS
      : columnCount === 2
        ? [ALL_PHOTOS.slice(0, 6), ALL_PHOTOS.slice(6, 12)]
        : [ALL_PHOTOS];

  return (
    <section className="gallery page-section container" id="photography">
      <div className="gallery-header">
        <m.h2
          className="section-title"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          Creative Works
        </m.h2>
        <m.p
          className="gallery-subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.12 }}
        >
          Capturing since Day One
        </m.p>
      </div>

      <div className="gallery-grid" key={`gallery-cols-${columnCount}`}>
        {renderedColumns.map((column, colIdx) => (
          <div key={`col-${colIdx}`} className="gallery-col">
            {column.map((photo) => (
              <a
                key={`photo-${photo.id}`}
                href="https://www.instagram.com/nipunmn"
                target="_blank"
                rel="noopener noreferrer"
                className="gallery-photo-card"
              >
                <img
                  src={photo.src}
                  alt={`Photography ${photo.id}`}
                  style={{ aspectRatio: photo.ratio }}
                  loading="lazy"
                  decoding="async"
                  className="photo-img"
                />
                <div className="photo-hover-overlay">
                  <BiLogoInstagram className="ig-icon" aria-hidden="true" />
                  <span>nipunmn</span>
                </div>
              </a>
            ))}
          </div>
        ))}
      </div>

      {/* Dynamic aspect-ratio video slideshow */}
      <m.div
        ref={carouselRef}
        className="video-carousel"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, delay: 0.15 }}
        onKeyDown={handleKeyDown}
        onMouseMove={revealArrowsTemporarily}
        onMouseEnter={revealArrowsTemporarily}
        onFocus={revealArrowsTemporarily}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured video works"
      >
        <div
          className="video-showcase glass-panel"
          style={{ '--video-ratio': currentRatio }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence mode="wait">
            <m.div
              key={activeVideo.id}
              className="video-slide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              {shouldLoadVideo ? (
                <video
                  className="showcase-video"
                  poster={activeVideo.poster}
                  muted
                  playsInline
                  autoPlay
                  loop
                  preload="auto"
                  onLoadedMetadata={handleVideoMetadata}
                >
                  <source src={activeVideo.src} type="video/mp4" />
                </video>
              ) : (
                activeVideo.poster && (
                  <img
                    src={activeVideo.poster}
                    alt={activeVideo.title}
                    loading="lazy"
                    decoding="async"
                    className="showcase-video"
                  />
                )
              )}
            </m.div>
          </AnimatePresence>

          <div className={`video-controls ${showArrows ? 'visible' : 'hidden'}`}>
            <button
              type="button"
              className="carousel-arrow"
              onClick={goToPrev}
              aria-label="Previous video"
              tabIndex={showArrows ? 0 : -1}
            >
              <BiChevronLeft />
            </button>
            <button
              type="button"
              className="carousel-arrow"
              onClick={goToNext}
              aria-label="Next video"
              tabIndex={showArrows ? 0 : -1}
            >
              <BiChevronRight />
            </button>
          </div>

          <div className="video-caption">
            <div className="video-caption-meta">
              <h3>{activeVideo.title}</h3>
              <p>{activeVideo.subtitle}</p>
            </div>

            {activeVideo.url && (
              <a
                href={activeVideo.url}
                target="_blank"
                rel="noreferrer"
                className="video-external-btn"
              >
                <span>Watch Full Video</span>
                <BiLinkExternal aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </m.div>
    </section>
  );
};

export default Gallery;
