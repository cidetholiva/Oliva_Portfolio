import { useEffect, useRef } from 'react';

import {
  Moon,
  Sun,
  Download,
} from 'lucide-react';

import {
  Link,
  useLocation,
  useNavigate,
} from 'react-router-dom';

import { resetWorkPreferences } from './ProjectNavigation';

interface HeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onShowResume?: () => void;
}

const navigation = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Work', id: 'work' },
  { label: 'Contact', id: 'contact' },
];

/* Accessible scrolling */

function scrollToElement(id: string) {

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  document.getElementById(id)?.scrollIntoView({
    behavior: reducedMotion ? 'auto' : 'smooth',
  });
}

export function Header({
  isDarkMode,
  toggleDarkMode,
  onShowResume,
}: HeaderProps) {

  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';

  const resumeTimer = useRef<number | null>(null);

  /* Clean up pending scroll timers */

  useEffect(() => {
    return () => {
      if (resumeTimer.current !== null) {
        window.clearTimeout(resumeTimer.current);
      }
    };
  }, []);

  /* Navigate without reloading the website */

  const scrollToSection = (sectionId: string) => {

    // Only Home resets the Work section.
    if (sectionId === 'home') {
      resetWorkPreferences();
    }

    if (isHomePage) {

      scrollToElement(sectionId);

    } else {

      navigate({
        pathname: '/',
        hash: `#${sectionId}`,
      });

    }
  };

  /* Resume Button */

  const handleResumeClick = () => {

    if (!onShowResume) return;

    onShowResume();

    if (!isHomePage) {

      navigate({
        pathname: '/',
        hash: '#resume',
      });

      return;
    }

    if (resumeTimer.current !== null) {
      window.clearTimeout(resumeTimer.current);
    }

    resumeTimer.current = window.setTimeout(() => {

      scrollToElement('resume');

      resumeTimer.current = null;

    }, 100);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">

      <nav className="max-w-7xl mx-auto backdrop-blur-md bg-white/40 dark:bg-black/40 border border-white/20 dark:border-white/10 rounded-full px-6 py-3 shadow-lg">

        <div className="flex items-center justify-between">

          {/* Logo */}

          <Link
            to="/"
            onClick={(event) => {

              if (
                event.defaultPrevented ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              ) {
                return;
              }

              if (isHomePage) {
                scrollToSection('home');
              } else {
                resetWorkPreferences();
              }

            }}
            className="text-2xl font-semibold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
          >

            Cideth Oliva

          </Link>

          {/* Navigation */}

          <ul className="hidden md:flex items-center gap-8">

            {navigation.map(item => (

              <li key={item.id}>

                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="text-gray-800 dark:text-white/90 hover:text-rose-500 dark:hover:text-rose-400 transition-colors"
                >

                  {item.label}

                </button>

              </li>

            ))}

          </ul>

          {/* Header Controls */}

          <div className="flex items-center gap-4">

            {/* Dark Mode */}

            <button
              type="button"
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-white/40 dark:bg-white/10 border border-white/20 hover:bg-white/60 dark:hover:bg-white/20 transition-colors"
              aria-label="Toggle dark mode"
              aria-pressed={isDarkMode}
            >

              {isDarkMode ? (

                <Sun className="w-5 h-5 text-rose-400" />

              ) : (

                <Moon className="w-5 h-5 text-rose-500" />

              )}

            </button>

            {/* Resume */}

            <button
              type="button"
              onClick={handleResumeClick}
              className="flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-rose-400 to-pink-500 text-white shadow-lg shadow-rose-500/30 hover:shadow-rose-500/50 hover:scale-105 transition-[transform,box-shadow]"
              aria-label="View resume"
            >

              <Download className="w-4 h-4" />

              <span className="hidden sm:inline">
                Resume
              </span>

            </button>

          </div>

        </div>

      </nav>

    </header>
  );
}