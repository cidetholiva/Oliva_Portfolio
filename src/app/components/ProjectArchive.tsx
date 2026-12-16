import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';

import { Link } from 'react-router-dom';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { ArchiveProject } from '../data/projects';

interface ArchiveProps {
  projects: ArchiveProject[];
  activeId: string;
  setActiveId: (id: string) => void;
}

// Original animated project covers
const animatedCovers: Record<string, string> = {
  dreamscape:
    'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/3a99dc3e-6cd9-457c-a966-47790bab898e_rw_1920.gif?h=5bfcdae4e4d7f477a71edc17e6de10e8',

  animation:
    'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/803bc13c-1beb-450c-a672-7a0a56935e67_rw_600.gif?h=af8c7bbcb03b656544a2086ce8e0db19',

  p5js:
    'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/343e3e24-5315-41ae-9c60-a4bf5afc6e94_rw_1920.gif?h=d3c714eb3f9bc45a03b105a88eb41bf8',
};

function offsetFor(
  index: number,
  active: number,
  total: number
) {
  const forward = (index - active + total) % total;

  return forward > total / 2
    ? forward - total
    : forward;
}

function AnimatedCover({ src }: { src: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      src={src}
      alt=""
      draggable={false}
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(false)}
      className={`archive-gif ${loaded ? 'is-loaded' : ''}`}
    />
  );
}

function CoverFace({
  project,
  active = false,
  reducedMotion = false,
}: {
  project: ArchiveProject;
  active?: boolean;
  reducedMotion?: boolean;
}) {
  const gif = animatedCovers[project.id];

  return (
    <div className="archive-face">
      <ImageWithFallback
        src={project.image}
        alt=""
        className="archive-image"
        loading={active ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
      />

      {active && gif && !reducedMotion && (
        <AnimatedCover key={gif} src={gif} />
      )}
    </div>
  );
}

export function ProjectArchive({
  projects,
  activeId,
  setActiveId,
}: ArchiveProps) {
  const activeIndex = Math.max(
    0,
    projects.findIndex(
      project => project.id === activeId
    )
  );

  const current = projects[activeIndex];

  const stageRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(activeIndex);
  const suppressClickUntil = useRef(0);

  const pointer = useRef<{
    id: number;
    x: number;
    y: number;
    dragging: boolean;
  } | null>(null);

  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
  );

  activeRef.current = activeIndex;

  useEffect(() => {
    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const update = () => setReducedMotion(media.matches);

    media.addEventListener('change', update);

    return () => {
      media.removeEventListener('change', update);
    };
  }, []);

  const goTo = (index: number) => {
    if (!projects.length) return;

    const normalized =
      ((index % projects.length) + projects.length) %
      projects.length;

    activeRef.current = normalized;

    setActiveId(projects[normalized].id);
  };

  const step = (direction: number) => {
    goTo(activeRef.current + direction);
  };

  // Horizontal trackpad scrolling
  useEffect(() => {
    const stage = stageRef.current;

    if (!stage || projects.length < 2) return;

    let accumulated = 0;
    let lastWheel = 0;
    let lastStep = 0;

    function handleWheel(event: WheelEvent) {
      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.shiftKey
            ? event.deltaY
            : 0;

      if (!delta) return;

      event.preventDefault();

      const now = performance.now();

      if (now - lastWheel > 180) {
        accumulated = 0;
      }

      lastWheel = now;

      accumulated +=
        delta *
        (event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? 80
            : 1);

      if (
        Math.abs(accumulated) >= 40 &&
        now - lastStep > 190
      ) {
        const direction = Math.sign(accumulated);

        const index =
          (activeRef.current +
            direction +
            projects.length) %
          projects.length;

        activeRef.current = index;

        setActiveId(projects[index].id);

        accumulated = 0;
        lastStep = now;
      }
    }

    stage.addEventListener(
      'wheel',
      handleWheel,
      { passive: false }
    );

    return () => {
      stage.removeEventListener('wheel', handleWheel);
    };
  }, [projects, setActiveId]);

  // Keyboard navigation
  function onKeyDown(
    event: KeyboardEvent<HTMLDivElement>
  ) {
    if (
      event.key === 'ArrowRight' ||
      event.key === 'ArrowLeft'
    ) {
      event.preventDefault();

      step(event.key === 'ArrowRight' ? 1 : -1);
    }

    if (event.key === 'Home') {
      event.preventDefault();
      goTo(0);
    }

    if (event.key === 'End') {
      event.preventDefault();
      goTo(projects.length - 1);
    }
  }

  // Drag and swipe interaction
  function onPointerDown(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (
      !event.isPrimary ||
      event.button !== 0 ||
      projects.length < 2
    ) {
      return;
    }

    suppressClickUntil.current = 0;

    pointer.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      dragging: false,
    };
  }

  function onPointerMove(
    event: PointerEvent<HTMLDivElement>
  ) {
    const start = pointer.current;

    if (!start || start.id !== event.pointerId) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    if (
      !start.dragging &&
      Math.abs(dy) > 12 &&
      Math.abs(dy) > Math.abs(dx)
    ) {
      pointer.current = null;
      return;
    }

    if (!start.dragging && Math.abs(dx) > 10) {
      start.dragging = true;

      if (event.pointerType === 'mouse') {
        event.currentTarget.setPointerCapture(
          event.pointerId
        );
      }

      event.currentTarget.dataset.dragging = 'true';
    }

    if (start.dragging) {
      const movement = Math.max(
        -150,
        Math.min(150, dx * 0.55)
      );

      event.currentTarget.style.setProperty(
        '--drag',
        `${movement}px`
      );

      event.preventDefault();
    }
  }

  function finishDrag(
    event: PointerEvent<HTMLDivElement>,
    cancelled = false
  ) {
    const start = pointer.current;

    if (!start || start.id !== event.pointerId) return;

    pointer.current = null;

    event.currentTarget.style.setProperty(
      '--drag',
      '0px'
    );

    delete event.currentTarget.dataset.dragging;

    if (start.dragging) {
      suppressClickUntil.current =
        performance.now() + 400;

      if (!cancelled) {
        const dx = event.clientX - start.x;

        if (Math.abs(dx) > 35) {
          step(dx < 0 ? 1 : -1);
        }
      }

      if (
        event.currentTarget.hasPointerCapture(
          event.pointerId
        )
      ) {
        event.currentTarget.releasePointerCapture(
          event.pointerId
        );
      }
    }
  }

  if (!current) return null;

  const yearLabel = [...current.years]
    .sort((a, b) => a - b)
    .join('–');

  return (
    <div className="archive">
      <div className="archive-viewport">
        <div
          ref={stageRef}
          className="archive-stage"
          role="region"
          aria-roledescription="carousel"
          aria-label="Project gallery. Use the arrow keys to browse."
          tabIndex={0}
          onKeyDown={onKeyDown}
          onDragStart={event =>
            event.preventDefault()
          }
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={event => finishDrag(event)}
          onPointerCancel={event =>
            finishDrag(event, true)
          }
          onLostPointerCapture={event => {
            if (event.target === event.currentTarget) {
              finishDrag(event, true);
            }
          }}
          onPointerLeave={event => {
            if (
              pointer.current &&
              !pointer.current.dragging
            ) {
              finishDrag(event, true);
            }
          }}
          onClickCapture={event => {
            if (
              performance.now() <
              suppressClickUntil.current
            ) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}
        >
          {projects.map((project, index) => {
            const offset = offsetFor(
              index,
              activeIndex,
              projects.length
            );

            const distance = Math.abs(offset);
            const active = distance === 0;
            const visible = distance <= 4;

            const style = {
              '--shift': `${
                active
                  ? 0
                  : Math.sign(offset) *
                    (57 + (distance - 1) * 32)
              }%`,

              '--depth': `${
                active
                  ? 0
                  : -100 - (distance - 1) * 75
              }px`,

              '--rotation': `${
                active
                  ? 0
                  : -Math.sign(offset) * 52
              }deg`,

              '--lift': `${
                active
                  ? 0
                  : 12 + (distance - 1) * 5
              }px`,

              '--card-brightness': active
                ? 1
                : Math.max(
                    0.65,
                    0.97 - distance * 0.09
                  ),

              zIndex: 10 - distance,
            } as CSSProperties;

            return (
              <div
                key={project.id}
                className={[
                  'archive-card',
                  active ? 'is-active' : '',
                  !visible ? 'is-outside' : '',
                ].join(' ')}
                style={style}
                aria-hidden={!visible || undefined}
              >
                {active ? (
                  <Link
                    to={project.link}
                    className="archive-cover"
                    draggable={false}
                    aria-label={`Open ${project.title}`}
                  >
                    <CoverFace
                      project={project}
                      active
                      reducedMotion={reducedMotion}
                    />
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="archive-cover"
                    tabIndex={-1}
                    disabled={!visible}
                    onClick={() => goTo(index)}
                    aria-label={`Select ${project.title}`}
                    title={project.title}
                  >
                    <CoverFace project={project} />
                  </button>
                )}

                {/* Mirrored glass reflection */}
                {active && (
                  <div
                    className="archive-reflection"
                    aria-hidden="true"
                  >
                    <CoverFace
                      project={project}
                      active
                      reducedMotion={reducedMotion}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Information changes with the focused card */}
      <div className="archive-information">
        <div
          key={current.id}
          className="archive-summary"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="archive-project-heading">
            <p className="archive-project-meta">
              {current.categories[0]}
              {yearLabel ? ` / ${yearLabel}` : ''}
            </p>

            <h3 className="archive-project-title">
              {current.title}
            </h3>
          </div>

          <div className="archive-project-description">
            <p>{current.description}</p>

            <Link
              to={current.link}
              className="archive-case-link"
            >
              View project
              <ArrowUpRight
                size={16}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {projects.length > 1 && (
          <div className="archive-navigation">
            <button
              type="button"
              className="archive-arrow"
              onClick={() => step(-1)}
              aria-label="Previous project"
            >
              <ArrowLeft size={19} />
            </button>

            <span className="archive-position">
              {String(activeIndex + 1).padStart(2, '0')}
              {' / '}
              {String(projects.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              className="archive-arrow"
              onClick={() => step(1)}
              aria-label="Next project"
            >
              <ArrowRight size={19} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}