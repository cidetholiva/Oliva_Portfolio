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

const VISIBLE_DISTANCE = 4;
const BUFFER_DISTANCE = 5;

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

/* PROJECT COVER */

function CoverFace({
  project,
  priority = false,
}: {
  project: ArchiveProject;
  priority?: boolean;
}) {
  return (
    <div className="archive-face">

      <ImageWithFallback
        key={project.image}
        src={project.image}
        alt=""
        className="archive-image"
        style={{
          objectFit: 'cover',
          objectPosition: 'center',
        }}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'low'}
        decoding="async"
        draggable={false}
      />

    </div>
  );
}

/* PROJECT ARCHIVE */

export function ProjectArchive({
  projects,
  activeId,
  setActiveId,
}: ArchiveProps) {

  const activeIndex = Math.max(
    0,
    projects.findIndex(
      (project) => project.id === activeId
    )
  );

  const current = projects[activeIndex];

  const hasProjects = projects.length > 0;

  const stageRef = useRef<HTMLDivElement>(null);

  const activeRef = useRef(activeIndex);

  const suppressClickUntil = useRef(0);

  const dragFrame = useRef<number | null>(null);

  const dragAmount = useRef(0);

  const pointer = useRef<{
    id: number;
    x: number;
    y: number;
    dragging: boolean;
  } | null>(null);

  const [inView, setInView] = useState(false);

  activeRef.current = activeIndex;

  /* Prioritize the visible cover */

  useEffect(() => {
    const stage = stageRef.current;

    if (!stage) return;

    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 }
    );

    observer.observe(stage);

    return () => observer.disconnect();

  }, [hasProjects]);

  useEffect(() => {
    return () => {
      if (dragFrame.current !== null) {
        cancelAnimationFrame(dragFrame.current);
      }
    };
  }, []);

  /* Project navigation */

  function goTo(index: number) {
    if (!projects.length) return;

    const normalized =
      ((index % projects.length) + projects.length) %
      projects.length;

    activeRef.current = normalized;

    setActiveId(projects[normalized].id);
  }

  function step(direction: number) {
    goTo(activeRef.current + direction);
  }

  /* Horizontal scrolling */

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

      accumulated += delta * (
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? 80
            : 1
      );

      if (
        Math.abs(accumulated) >= 40 &&
        now - lastStep > 190
      ) {

        const direction = Math.sign(accumulated);

        const index =
          (
            activeRef.current +
            direction +
            projects.length
          ) % projects.length;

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

    return () =>
      stage.removeEventListener(
        'wheel',
        handleWheel
      );

  }, [projects, setActiveId]);

  /* Keyboard navigation */

  function onKeyDown(
    event: KeyboardEvent<HTMLDivElement>
  ) {
    if (
      event.key === 'ArrowRight' ||
      event.key === 'ArrowLeft'
    ) {

      event.preventDefault();

      step(
        event.key === 'ArrowRight' ? 1 : -1
      );

    } else if (event.key === 'Home') {

      event.preventDefault();
      goTo(0);

    } else if (event.key === 'End') {

      event.preventDefault();
      goTo(projects.length - 1);

    }
  }

  /* Drag navigation */

  function onPointerDown(
    event: PointerEvent<HTMLDivElement>
  ) {

    if (
      !event.isPrimary ||
      event.button !== 0 ||
      projects.length < 2
    ) return;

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

    if (
      !start ||
      start.id !== event.pointerId
    ) return;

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

    if (
      !start.dragging &&
      Math.abs(dx) > 10
    ) {

      start.dragging = true;

      if (event.pointerType === 'mouse') {
        event.currentTarget.setPointerCapture(
          event.pointerId
        );
      }

      event.currentTarget.dataset.dragging = 'true';
    }

    if (start.dragging) {

      dragAmount.current = Math.max(
        -150,
        Math.min(150, dx * 0.55)
      );

      if (dragFrame.current === null) {

        dragFrame.current = requestAnimationFrame(() => {

          stageRef.current?.style.setProperty(
            '--drag',
            `${dragAmount.current}px`
          );

          dragFrame.current = null;

        });
      }

      event.preventDefault();
    }
  }

  function finishDrag(
    event: PointerEvent<HTMLDivElement>,
    cancelled = false
  ) {

    const start = pointer.current;

    if (
      !start ||
      start.id !== event.pointerId
    ) return;

    pointer.current = null;

    if (dragFrame.current !== null) {

      cancelAnimationFrame(dragFrame.current);

      dragFrame.current = null;

    }

    dragAmount.current = 0;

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

      {/* Carousel */}

      <div className="archive-viewport">

        <div
          ref={stageRef}
          className="archive-stage"
          role="region"
          aria-roledescription="carousel"
          aria-label="Project gallery. Use the arrow keys to browse."
          tabIndex={0}
          onKeyDown={onKeyDown}
          onDragStart={(event) => event.preventDefault()}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(event) => finishDrag(event)}
          onPointerCancel={(event) =>
            finishDrag(event, true)
          }
          onLostPointerCapture={(event) => {
            if (event.target === event.currentTarget) {
              finishDrag(event, true);
            }
          }}
          onPointerLeave={(event) => {
            if (
              pointer.current &&
              !pointer.current.dragging
            ) {
              finishDrag(event, true);
            }
          }}
          onClickCapture={(event) => {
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

            if (distance > BUFFER_DISTANCE) {
              return null;
            }

            const active = distance === 0;

            const visible =
              distance <= VISIBLE_DISTANCE;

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

              '--card-brightness':
                active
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

                {/* Active project */}

                {active ? (

                  <Link
                    to={project.link}
                    className="archive-cover"
                    draggable={false}
                    aria-label={`Open ${project.title}`}
                  >

                    <CoverFace
                      project={project}
                      priority={inView}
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

                {/* Matching reflection */}

                {active && (

                  <div
                    className="archive-reflection"
                    aria-hidden="true"
                  >

                    <CoverFace
                      project={project}
                      priority={inView}
                    />

                  </div>

                )}

              </div>
            );

          })}

        </div>

      </div>

      {/* Project information */}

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

        {/* Navigation arrows */}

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