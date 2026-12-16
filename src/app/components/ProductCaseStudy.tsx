import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
} from 'lucide-react';

import { ImageWithFallback } from './figma/ImageWithFallback';
import { ProjectTools } from './ProjectTools';
import { ProjectNavigation } from './ProjectNavigation';

type Artifact =
  | {
      type: 'embed';
      title: string;
      src: string;
      caption?: string;
    }
  | {
      type: 'image';
      title: string;
      src: string;
      caption?: string;
    }
  | {
      type: 'gallery';
      title: string;
      images: {
        src: string;
        alt: string;
        caption?: string;
      }[];
    };

export type ProductCaseStudyData = {
  title: string;
  summary: string;
  heroImage: string;
  role: string;
  timeline: string;
  tools: string[];
  tags: string[];

  links?: {
    label: string;
    href: string;
    github?: boolean;
  }[];

  problem: string;
  solution: string;

  reframe: {
    beforeLabel: string;
    before: string;
    afterLabel: string;
    after: string;
  };

  flow: {
    title: string;
    description: string;
  }[];

  process: {
    title: string;
    description: string;
  }[];

  artifacts: Artifact[];

  outcome: string;
  outcomeTitle?: string;

  metrics?: {
    value: string;
    label: string;
  }[];

  reflection: string;
  next: string;
};

const gradientText =
  'bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent';

const glass =
  'bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/50 dark:border-white/10 rounded-3xl';

const heading =
  'text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-5';

const paragraph =
  'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const secondaryButton =
  'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-800 dark:text-white hover:scale-105 transition-all duration-300';

const pinkButton =
  'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-500/25 hover:scale-105 transition-all duration-300';

export function ProductCaseStudy({
  project,
}: {
  project: ProductCaseStudyData;
}) {
  return (
    <main className="min-h-screen pt-32 pb-20 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Back Button */}

        <Link
          to="/#work"
          className={`${secondaryButton} mb-8`}
        >
          <ArrowLeft size={18} />
          Back to My Work
        </Link>

        {/* Project Introduction */}

        <div className="mb-8">

          <h1
            className={`text-5xl md:text-6xl font-bold tracking-tight mb-4 ${gradientText}`}
          >
            {project.title}
          </h1>

          <p className={`${paragraph} mb-6`}>
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3">

            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-rose-400/15 text-rose-600 dark:text-rose-300 text-sm"
              >
                {tag}
              </span>
            ))}

            {project.links?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={pinkButton}
              >
                {link.github ? (
                  <Github size={17} />
                ) : (
                  <ExternalLink size={17} />
                )}

                {link.label}
              </a>
            ))}

          </div>

        </div>

        {/* Cover Image */}

        <div className="rounded-3xl overflow-hidden mb-8 shadow-lg">

          <ImageWithFallback
            src={project.heroImage}
            alt={`${project.title} project preview`}
            className="block w-full aspect-video object-cover"
          />

        </div>

        {/* Project Information */}

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.65fr_1.5fr] gap-5 mb-12">

          <div className={`${glass} p-6`}>

            <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
              My Role
            </h2>

            <p className="text-base md:text-lg font-medium text-gray-900 dark:text-white leading-relaxed">
              {project.role}
            </p>

          </div>

          <div className={`${glass} p-6`}>

            <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
              Timeline
            </h2>

            <p className="text-base md:text-lg font-medium text-gray-900 dark:text-white leading-relaxed">
              {project.timeline}
            </p>

          </div>

          <div className={`${glass} p-6 relative z-10`}>

            <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
              Tools & Technologies
            </h2>

            <ProjectTools tools={project.tools} />

          </div>

        </div>

        {/* Main Case Study */}

        <div className="space-y-14">

          {/* Problem & Solution */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <section className={`${glass} p-7`}>

              <h2
                className={`text-2xl md:text-3xl font-bold mb-4 ${gradientText}`}
              >
                The Problem
              </h2>

              <p className={paragraph}>
                {project.problem}
              </p>

            </section>

            <section className={`${glass} p-7`}>

              <h2
                className={`text-2xl md:text-3xl font-bold mb-4 ${gradientText}`}
              >
                The Solution
              </h2>

              <p className={paragraph}>
                {project.solution}
              </p>

            </section>

          </div>

          {/* Design Reframe */}

          <section>

            <h2 className={heading}>
              Rethinking the experience
            </h2>

            <div className="rounded-3xl bg-gradient-to-r from-rose-400/10 to-pink-400/10 border border-rose-300/20 dark:border-pink-400/20 p-7 md:p-10">

              <div className="grid grid-cols-1 md:grid-cols-[1fr_48px_1fr] items-start gap-5">

                <div className="text-center md:text-left">

                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                    {project.reframe.beforeLabel}
                  </p>

                  <h3 className="text-2xl font-semibold leading-snug text-gray-800 dark:text-white">
                    {project.reframe.before}
                  </h3>

                </div>

                <div className="flex justify-center self-center text-rose-500">

                  <ArrowRight
                    size={30}
                    className="rotate-90 md:rotate-0"
                  />

                </div>

                <div className="text-center md:text-left">

                  <p className="text-sm text-rose-600 dark:text-rose-300 mb-3">
                    {project.reframe.afterLabel}
                  </p>

                  <h3
                    className={`text-2xl font-semibold leading-snug ${gradientText}`}
                  >
                    {project.reframe.after}
                  </h3>

                </div>

              </div>

            </div>

          </section>

          {/* User Flow */}

          <section>

            <h2 className={heading}>
              How it works
            </h2>

            <div className="flex flex-col md:flex-row items-stretch gap-4">

              {project.flow.map((step, index) => (

                <div
                  key={step.title}
                  className="contents"
                >

                  <div
                    className={`flex-1 rounded-3xl p-6 text-center flex flex-col justify-center ${
                      index === project.flow.length - 1
                        ? 'bg-rose-400/15 dark:bg-rose-400/10 border border-rose-300/30'
                        : glass
                    }`}
                  >

                    <h3
                      className={`text-xl font-semibold mb-2 ${
                        index === project.flow.length - 1
                          ? 'text-rose-600 dark:text-rose-300'
                          : 'text-gray-900 dark:text-white'
                      }`}
                    >
                      {step.title}
                    </h3>

                    <p className="text-base text-gray-600 dark:text-gray-300">
                      {step.description}
                    </p>

                  </div>

                  {index < project.flow.length - 1 && (

                    <div className="flex items-center justify-center text-rose-500">

                      <ArrowRight
                        size={25}
                        className="rotate-90 md:rotate-0"
                      />

                    </div>

                  )}

                </div>

              ))}

            </div>

          </section>

          {/* Design Process */}

          <section>

            <h2 className={heading}>
              Design Process
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {project.process.map((step) => (

                <div key={step.title}>

                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {step.title}
                  </h3>

                  <p className={paragraph}>
                    {step.description}
                  </p>

                </div>

              ))}

            </div>

          </section>

          {/* Images, Videos & Presentations */}

          {project.artifacts.map((artifact) => (

            <section key={artifact.title}>

              <h2 className={heading}>
                {artifact.title}
              </h2>

              {artifact.type === 'embed' && (

                <div className="rounded-2xl overflow-hidden shadow-lg">

                  <iframe
                    src={artifact.src}
                    title={artifact.title}
                    loading="lazy"
                    className="block w-full aspect-video border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                  />

                </div>

              )}

              {artifact.type === 'image' && (

                <div className="rounded-2xl overflow-hidden shadow-lg">

                  <ImageWithFallback
                    src={artifact.src}
                    alt={artifact.title}
                    loading="lazy"
                    className="block w-full h-auto"
                  />

                </div>

              )}

              {artifact.type === 'gallery' && (

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  {artifact.images.map((item) => (

                    <div
                      key={item.src}
                      className="rounded-2xl overflow-hidden shadow-lg"
                    >

                      <ImageWithFallback
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="block w-full h-auto"
                      />

                    </div>

                  ))}

                </div>

              )}

            </section>

          ))}

          {/* Outcome */}

          <section>

            <h2 className={heading}>
              {project.outcomeTitle ?? 'What I Built'}
            </h2>

            {project.metrics &&
              project.metrics.length > 0 && (

              <div
                className={`grid grid-cols-1 gap-5 mb-6 ${
                  project.metrics.length === 3
                    ? 'sm:grid-cols-3'
                    : project.metrics.length === 2
                    ? 'sm:grid-cols-2'
                    : ''
                }`}
              >

                {project.metrics.map((metric) => (

                  <div
                    key={metric.label}
                    className={`${glass} p-7 text-center`}
                  >

                    <h3
                      className={`text-4xl font-bold mb-3 ${gradientText}`}
                    >
                      {metric.value}
                    </h3>

                    <p className="text-base text-gray-600 dark:text-gray-300">
                      {metric.label}
                    </p>

                  </div>

                ))}

              </div>

            )}

            <p className={paragraph}>
              {project.outcome}
            </p>

          </section>

          {/* Reflection */}

          <section className="border-t border-gray-900/10 dark:border-white/10 pt-8">

            <h2 className={heading}>
              Reflection
            </h2>

            <p className={`${paragraph} max-w-4xl`}>
              {project.reflection}
            </p>

          </section>

          {/* What's Next */}

          <section>

            <h2 className={heading}>
              What's Next?
            </h2>

            <p className={`${paragraph} max-w-4xl`}>
              {project.next}
            </p>

          </section>

        </div>

        {/* Case Study Navigation */}

        <ProjectNavigation />

      </div>

    </main>
  );
}