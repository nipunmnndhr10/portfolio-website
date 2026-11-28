import { AnimatePresence, m } from 'framer-motion';
import { BiMoon, BiSun } from 'react-icons/bi';
import './ThemeToggle.css';

const ThemeToggle = ({ theme, onToggle }) => {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={theme}
          className="theme-toggle-icon"
          initial={{ rotate: -75, scale: 0.5, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 75, scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          {isDark ? <BiSun /> : <BiMoon />}
        </m.span>
      </AnimatePresence>
    </button>
  );
};

export default ThemeToggle;
