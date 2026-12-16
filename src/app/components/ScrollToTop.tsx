import { useEffect, useRef } from 'react';

import {
  useLocation,
  useNavigationType,
} from 'react-router-dom';

import { archiveProjects } from '../data/projects';

import {
  readWorkPreference,
  rememberProject,
} from './ProjectNavigation';

export function ScrollToTop() {
  const {
    pathname,
    search,
    hash,
    key,
  } = useLocation();

  const navigationType = useNavigationType();

  const previousPath = useRef(
    pathname + search
  );

  useEffect(() => {
    const original = window.history.scrollRestoration;

    window.history.scrollRestoration = 'manual';

    return () => {
      window.history.scrollRestoration = original;
    };
  }, []);

  useEffect(() => {
    const oldPath = previousPath.current;

    const currentPath = pathname + search;

    previousPath.current = currentPath;

    const isProject = archiveProjects.some(
      (project) => project.link === currentPath
    );

    const wasProject = archiveProjects.some(
      (project) => project.link === oldPath
    );

    if (isProject) {
      rememberProject(currentPath);
    }

    const returnToWork =
      pathname === '/' &&
      (
        hash === '#work' ||
        (
          !hash &&
          navigationType === 'POP' &&
          wasProject
        )
      );

    const scroll = () => {

      /* Return to the selected project */

      if (returnToWork) {
        const work =
          document.getElementById('work');

        if (!work) return;

        const view =
          readWorkPreference<string>(
            'view',
            'Archive'
          );

        const selection =
          readWorkPreference<string>(
            'selection',
            ''
          );

        const project = archiveProjects.find(
          (item) => item.id === selection
        );

        const selectedCard =
          view !== 'Archive' && project
            ? Array.from(
                work.querySelectorAll<HTMLAnchorElement>(
                  'a[href]'
                )
              ).find(
                (link) =>
                  link.getAttribute('href') ===
                  project.link
              )
            : undefined;

        const target = selectedCard ?? work;

        const top =
          target.getBoundingClientRect().top +
          window.scrollY -
          100;

        window.scrollTo({
          top: Math.max(0, top),
          behavior: 'instant',
        });

        return;
      }

      /* Scroll to a homepage section */

      if (hash) {
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({
            behavior: 'instant',
            block: 'start',
          });

        return;
      }

      /* New case studies start at the top */

      window.scrollTo({
        top: 0,
        behavior: 'instant',
      });
    };

    const timer = window.setTimeout(
      scroll,
      100
    );

    return () => window.clearTimeout(timer);

  }, [
    pathname,
    search,
    hash,
    key,
    navigationType,
  ]);

  return null;
}