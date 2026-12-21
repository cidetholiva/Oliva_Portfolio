import { useEffect, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import { archiveProjects } from '../data/projects';

const prefix = 'oliva-work:';

/* Reset Work Preferences */

export const WORK_RESET_EVENT = 'oliva-work:reset';

export function resetWorkPreferences() {
  try {
    ['view', 'category', 'year', 'selection'].forEach(key => {
      sessionStorage.removeItem(prefix + key);
    });
  } catch {
    // Continue normally if storage is unavailable.
  }

  window.dispatchEvent(new Event(WORK_RESET_EVENT));
}

/* Read Saved Preferences */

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

/* Save Preferences */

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

/* Persistent React State */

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

/* Find Current Project */

function findProject(path: string) {
  const exact = archiveProjects.find(
    project => project.link === path
  );

  if (exact) return exact;

  const [pathname, query = ''] = path.split(/[?#]/);

  const normalized =
    pathname.replace(/\/+$/, '') || '/';

  if (normalized === '/graphic-design') {

    const client = new URLSearchParams(query).get('client');

    if (client) {
      return archiveProjects.find(
        project =>
          project.id === client ||
          project.link === `/project/${client}` ||
          project.link === `/graphic-design?client=${client}`
      );
    }
  }

  return archiveProjects.find(
    project =>
      project.link
        .split(/[?#]/)[0]
        .replace(/\/+$/, '') === normalized
  );
}

/* Find Projects Matching Current Filters */

function getFilteredProjects() {

  const category = readWorkPreference<string>(
    'category',
    'All work'
  );

  const year = readWorkPreference<string>(
    'year',
    'all'
  );

  return archiveProjects.filter(project => {

    const matchesCategory =
      category === 'All work' ||
      project.categories.some(
        item => item === category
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

/* Remember the Current Project */

export function rememberProject(path: string) {

  const project = findProject(path);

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
      item => item === category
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

/* Find the Next Project */

function getNextProject(path: string) {

  const current = findProject(path);

  if (!current) return undefined;

  let projects = getFilteredProjects();

  if (
    !projects.some(
      project => project.id === current.id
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
    project => project.id === current.id
  );

  if (index < 0 || projects.length < 2) {
    return undefined;
  }

  return projects[
    (index + 1) % projects.length
  ];
}

/* Check Normal Same-Tab Navigation */

function isSameTabClick(
  event: MouseEvent<HTMLAnchorElement>
) {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

/* Shared Back to My Work Button */

export function BackToMyWork({
  className,
}: {
  className?: string;
}) {

  const { pathname, search } = useLocation();

  return (
    <Link
      to="/#work"
      onClick={event => {

        if (isSameTabClick(event)) {
          rememberProject(pathname + search);
        }

      }}
      className={
        className ??
        'inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-800 dark:text-white hover:bg-white/80 dark:hover:bg-white/20 transition-colors'
      }
    >

      <ArrowLeft size={18} aria-hidden="true" />

      Back to My Work

    </Link>
  );
}

/* Shared Case Study Navigation */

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

      <BackToMyWork />

      {/* Next Project */}

      {next && (

        <Link
          to={next.link}
          onClick={event => {

            if (isSameTabClick(event)) {
              rememberProject(next.link);
            }

          }}
          aria-label={`Next project: ${next.title}`}
          className="group inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40 hover:scale-105 transition-all duration-300"
        >

          Next

          <ArrowRight
            size={18}
            aria-hidden="true"
            className="group-hover:translate-x-1 transition-transform"
          />

        </Link>

      )}

    </nav>
  );
}