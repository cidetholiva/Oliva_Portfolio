import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ImageWithFallback } from './figma/ImageWithFallback';
import type { ArchiveProject } from '../data/projects';

interface ProjectTimelineProps {
  projects: ArchiveProject[];
  selectedYear: string;
}

export function ProjectTimeline({
  projects,
  selectedYear,
}: ProjectTimelineProps) {
  const groups = new Map<number | null, ArchiveProject[]>();

  for (const project of projects) {
    const group = project.years.length
      ? selectedYear === 'all'
        ? Math.max(...project.years)
        : Number(selectedYear)
      : null;

    groups.set(group, [
      ...(groups.get(group) ?? []),
      project,
    ]);
  }

  const ordered = [...groups.entries()].sort(
    ([a], [b]) => (b ?? -1) - (a ?? -1)
  );

  return (
    <div className="work-timeline">

      {ordered.map(([year, items]) => (

        <section
          key={year ?? 'undated'}
          className="timeline-group"
          aria-label={
            year !== null
              ? String(year)
              : 'Additional projects'
          }
        >

          {year !== null ? (
            <h3>{year}</h3>
          ) : (
            <div
              className="max-md:hidden"
              aria-hidden="true"
            />
          )}

          <div className="timeline-items">

            {items.map((project) => (

              <Link
                className="timeline-project"
                to={project.link}
                key={project.id}
              >

                <ImageWithFallback
                  src={project.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="timeline-image"
                />

                <div className="timeline-content">

                  <h4>{project.title}</h4>

                  <p>{project.description}</p>

                  {project.years.length > 1 && (
                    <span className="timeline-date">
                      {project.years.join('–')}
                    </span>
                  )}

                  <div className="archive-tags">

                    {project.tags.map((tag) => (
                      <span key={tag}>
                        {tag}
                      </span>
                    ))}

                  </div>

                </div>

                <ArrowUpRight
                  className="timeline-link-icon"
                  size={21}
                  aria-hidden="true"
                />

              </Link>

            ))}

          </div>

        </section>

      ))}

    </div>
  );
}