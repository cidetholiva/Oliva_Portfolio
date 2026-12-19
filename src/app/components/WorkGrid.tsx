import { ImageWithFallback } from './figma/ImageWithFallback';
import { Link } from 'react-router-dom';
import type { ArchiveProject } from '../data/projects';
import { ArrowUpRight } from 'lucide-react';

interface WorkGridProps {
  projects: ArchiveProject[];
}

export function WorkGrid({ projects }: WorkGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">

      {projects.map(project => (

        <Link
          key={project.id}
          to={project.link}
          className="group relative flex flex-col overflow-hidden rounded-3xl bg-white/40 dark:bg-white/10 border border-white/40 dark:border-white/20 shadow-lg hover:shadow-xl hover:shadow-rose-500/20 transition-[transform,box-shadow] duration-300 hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none"
        >

          {/* Project Thumbnail */}

          <div className="aspect-[4/3] overflow-hidden relative">

            <ImageWithFallback
              src={project.image}
              alt={project.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 motion-reduce:transform-none motion-reduce:transition-none"
            />

          </div>

          {/* Project Information */}

          <div className="p-6 space-y-2 flex-1">

            <div className="flex items-start justify-between gap-3">

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-rose-500 dark:group-hover:text-rose-400 transition-colors">

                {project.title}

              </h3>

              <ArrowUpRight
                size={20}
                aria-hidden="true"
                className="shrink-0 text-gray-400 group-hover:text-rose-500 transition-colors"
              />

            </div>

            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">

              {project.description}

            </p>

          </div>

          {/* Lightweight Hover Glow */}

          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-3xl bg-gradient-to-br from-rose-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none motion-reduce:transition-none"
          />

        </Link>

      ))}

    </div>
  );
}