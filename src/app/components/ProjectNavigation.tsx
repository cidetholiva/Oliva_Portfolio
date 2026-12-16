import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import { archiveProjects } from '../data/projects';

const prefix = 'oliva-work:';


/* Read saved preferences */

export function readWorkPreference<T>(
  key: string,
  fallback: T
): T {
  try {
    const raw = sessionStorage.getItem(prefix + key);

    return raw === null
      ? fallback
      : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}


/* Save preferences */

function saveWorkPreference<T>(
  key: string,
  value: T
) {
  try {
    sessionStorage.setItem(
      prefix + key,
      JSON.stringify(value)
    );
  } catch {
    // Continue normally if storage is unavailable.
  }
}


/* Persistent React state */

export function useWorkPreference<T>(
  key: string,
  fallback: T
) {
  const [value, setValue] = useState<T>(
    () => readWorkPreference(key, fallback)
  );

  useEffect(() => {
    saveWorkPreference(key, value);
  }, [key, value]);

  return [value, setValue] as const;
}


/* Find projects matching the current filters */

function getFilteredProjects() {
  const category = readWorkPreference<string>(
    'category',
    'All work'
  );

  const year = readWorkPreference<string>(
    'year',
    'all'
  );

  return archiveProjects.filter((project) => {

    const matchesCategory =
      category === 'All work' ||
      project.categories.some(
        (item) => item === category
      );

    const matchesYear =
      year === 'all' ||
      (
        year === 'undated'
          ? project.years.length === 0
          : project.years.includes(Number(year))
      );

    return matchesCategory && matchesYear;
  });
}


/* Remember the currently opened project */

export function rememberProject(path: string) {
  const project = archiveProjects.find(
    (item) => item.link === path
  );

  if (!project) return;

  saveWorkPreference('selection', project.id);

  const category = readWorkPreference<string>(
    'category',
    'All work'
  );

  const year = readWorkPreference<string>(
    'year',
    'all'
  );

  if (
    category !== 'All work' &&
    !project.categories.some(
      (item) => item === category
    )
  ) {
    saveWorkPreference('category', 'All work');
  }

  if (
    year !== 'all' &&
    (
      year === 'undated'
        ? project.years.length !== 0
        : !project.years.includes(Number(year))
    )
  ) {
    saveWorkPreference('year', 'all');
  }
}


/* Find the next project */

function getNextProject(path: string) {
  let projects = getFilteredProjects();

  if (
    !projects.some(
      (project) => project.link === path
    )
  ) {
    projects = archiveProjects;
  }

  const view = readWorkPreference<string>(
    'view',
    'Archive'
  );

  const year = readWorkPreference<string>(
    'year',
    'all'
  );

  if (view === 'Timeline' && year === 'all') {
    projects = [...projects].sort(
      (a, b) =>
        Math.max(-1, ...b.years) -
        Math.max(-1, ...a.years)
    );
  }

  const index = projects.findIndex(
    (project) => project.link === path
  );

  if (index < 0 || projects.length < 2) {
    return undefined;
  }

  return projects[
    (index + 1) % projects.length
  ];
}


/* Shared case study navigation */

export function ProjectNavigation() {
  const { pathname, search } = useLocation();

  const next = getNextProject(
    pathname + search
  );

  return (
    <nav
      aria-label="Case study navigation"
      className="mt-12 pt-8 border-t border-gray-900/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4"
    >

      {/* Back to My Work */}

      <Link
        to="/#work"
        className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-800 dark:text-white hover:bg-white/80 dark:hover:bg-white/20 transition-colors"
      >
        <ArrowLeft size={18} />

        Back to My Work
      </Link>


      {/* Next Project */}

      {next && (
        <Link
          to={next.link}
          aria-label={`Next project: ${next.title}`}
          className="group inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40 hover:scale-105 transition-all duration-300"
        >

          Next

          <ArrowRight
            size={18}
            className="group-hover:translate-x-1 transition-transform"
          />

        </Link>
      )}

    </nav>
  );
}