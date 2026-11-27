import { useEffect, useState } from 'react';
import {
  BiCamera,
  BiCodeAlt,
  BiEnvelope,
  BiHomeAlt2,
  BiTerminal,
  BiUser,
} from 'react-icons/bi';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'home', icon: <BiHomeAlt2 />, label: 'Home' },
  { id: 'about', icon: <BiUser />, label: 'About' },
  { id: 'skills', icon: <BiTerminal />, label: 'Skills' },
  { id: 'projects', icon: <BiCodeAlt />, label: 'Projects' },
  { id: 'photography', icon: <BiCamera />, label: 'Craft' },
  { id: 'contact', icon: <BiEnvelope />, label: 'Contact' },
];

const Navbar = () => {
  const [active, setActive] = useState('home');

  useEffect(() => {
    let frameId = null;

    const updateActiveSection = () => {
      frameId = null;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollBottom >= docHeight - 40) {
        setActive('contact');
        return;
      }

      const viewportCenter = window.innerHeight * 0.45;
      let current = 'home';

      for (const item of NAV_ITEMS) {
        const element = document.getElementById(item.id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
          current = item.id;
          break;
        }
      }

      setActive(current);
    };

    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="navbar glass-panel" aria-label="Primary navigation">
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            type="button"
            key={item.id}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => scrollTo(item.id)}
            aria-label={item.label}
            aria-current={isActive ? 'location' : undefined}
          >
            <span className="nav-icon" aria-hidden="true">
              {item.icon}
            </span>
            <span className="label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default Navbar;
