
import { useState, type ReactNode } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Github,
  Play,
  X,
} from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';

import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ProjectTools } from '../components/ProjectTools';
import {
  BackToMyWork,
  ProjectNavigation,
} from '../components/ProjectNavigation';

const cdn =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/';

const images = {
  hero: cdn + '1335e521-8f80-4e3e-bf65-2afe93667b92_rw_1920.png?h=57c2af5b36044ca5a3c9f257e3507dbe',
  flow: cdn + '2e9715e2-5fd7-4d20-96f8-c1ac5542cf83_rw_1200.png?h=093e3ec038602445de5eed84cd3b7e30',
  research: cdn + '65bf6404-f6f8-47b8-a2aa-219ef3d4943c_rw_1200.png?h=e9b0f0d8a3bf13a560bdb88cff46a634',
  heuristics: cdn + '60f2483e-1f9f-490b-b824-d07f2a30510e_rw_1200.png?h=13c930b3b57056ea0f8384dadbf307cb',
  decisions: cdn + 'fc6a4037-04bb-4d31-b73f-d3c742462cd9_rw_1920.png?h=9a47973967f3f6b705c69472d8517809',
  testing: cdn + 'b0d370b6-489f-44ea-969e-2872d5f69097_rw_1200.png?h=94c88ac7097af383284eda28c97ed182',
  lowHome: cdn + '9efc78d7-1e5f-4753-9230-5bb3131529af_rw_600.PNG?h=fc37462385a1c7694de093487fb8756a',
  lowAbout: cdn + '361b1180-1592-4e3c-acee-bcb827857150_rw_600.PNG?h=64d0988dd38f824b3327cab66ad61a42',
  highHome: cdn + '705d785e-aa71-4b01-9f41-6741ab836a1e_rw_600.png?h=a7cb33ec5c9e27b799dda77a185fe024',
  highAbout: cdn + '5bda2d0b-51fd-459a-8e30-8b486b19d039_rw_600.png?h=fc54bf83ec1f7a016a2c077af58125ff',
  final: cdn + 'e11a15e6-d31b-43bd-af1c-e788e5703330_rw_1200.gif?h=e0e1bf91380af977174712c52f90d718',
};

const miroUrl =
  'https://miro.com/app/live-embed/uXjVEBcbOEQ=/?embedMode=view_only_without_ui&moveToViewport=-5970%2C-4401%2C12980%2C8801&embedId=255015160805';

const liveUrl = 'https://major-decisions.vercel.app/';
const githubUrl = 'https://github.com/cidetholiva/major-decisions';
const videoId = '1jx_7iQbWgw';

const tags = [
  'Product Design',
  'UX Research',
  'Full-Stack Development',
];

const toolRows = [
  ['Figma', 'Miro', 'Canva', 'Procreate', 'React', 'TypeScript'],
  ['JavaScript', 'Vite', 'Tailwind CSS', 'HTML', 'Supabase', 'Vercel'],
];

const gradient =
  'bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent';

const heading =
  'text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white';

const body =
  'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const subheading =
  'text-lg md:text-xl font-semibold text-gray-900 dark:text-white';

const glass =
  'rounded-3xl bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 backdrop-blur-xl';

const divider =
  'border-gray-900/10 dark:border-white/10';

const pinkButton =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium shadow-lg shadow-rose-500/25 hover:scale-105 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500';

// REUSABLE SECTION

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className={`border-t ${divider} pt-8 md:pt-10`}>
      <h2 className={`${heading} mb-5`}>{title}</h2>

      <div className="space-y-5">
        {children}
      </div>
    </section>
  );
}

// EXPANDABLE IMAGES

function ZoomImage({
  src,
  caption,
  frame = 'natural',
}: {
  src: string;
  caption: string;
  frame?: 'natural' | 'bare';
}) {
  const frameClass =
    frame === 'bare' ? '' : 'rounded-2xl shadow-lg';

  return (
    <figure className="min-w-0">
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label={`Enlarge ${caption}`}
            className={`relative block w-full overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 ${frameClass}`}
          >
            <ImageWithFallback
              src={src}
              alt={caption}
              loading="lazy"
              className="block w-full h-auto"
            />
          </button>
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-sm" />

          <Dialog.Content className="fixed left-1/2 top-1/2 z-[201] w-[94vw] max-w-[1440px] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-neutral-950 text-white shadow-2xl outline-none">
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <Dialog.Title className="font-medium">
                {caption}
              </Dialog.Title>

              <Dialog.Description className="sr-only">
                Enlarged project image. Press Escape or use the
                close button to return.
              </Dialog.Description>

              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close image viewer"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <X size={24} />
                </button>
              </Dialog.Close>
            </div>

            <div className="flex h-[76dvh] items-center justify-center overflow-hidden px-2 pb-3 sm:px-4">
              <ImageWithFallback
                src={src}
                alt={caption}
                className="h-full w-full object-contain rounded-xl"
              />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </figure>
  );
}

// HERO VIDEO

function DemoPlayer() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl shadow-lg bg-black">
      <style>{`
        .major-decisions-video-trigger .major-decisions-video-play,
        .major-decisions-video-trigger .major-decisions-video-overlay {
          opacity: 0 !important;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }

        .major-decisions-video-trigger:hover .major-decisions-video-play,
        .major-decisions-video-trigger:focus-visible .major-decisions-video-play {
          opacity: 1 !important;
        }

        .major-decisions-video-trigger:hover .major-decisions-video-overlay,
        .major-decisions-video-trigger:focus-visible .major-decisions-video-overlay {
          opacity: 0.45 !important;
        }

        @media (hover: none) and (pointer: coarse) {
          .major-decisions-video-trigger .major-decisions-video-play {
            opacity: 1 !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .major-decisions-video-trigger .major-decisions-video-play,
          .major-decisions-video-trigger .major-decisions-video-overlay {
            transition: none;
          }
        }
      `}</style>

      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&playsinline=1`}
          title="Major Decisions demo video"
          className="block w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          aria-label="Play Major Decisions demo video"
          onClick={() => setPlaying(true)}
          className="major-decisions-video-trigger group relative block w-full h-full overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-rose-500"
        >
          <ImageWithFallback
            src={images.hero}
            alt="Major Decisions video preview"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />

          <span
            aria-hidden="true"
            className="major-decisions-video-overlay absolute inset-0 bg-black"
          />

          <span
            aria-hidden="true"
            className="major-decisions-video-play absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xl shadow-rose-500/30"
          >
            <Play
              size={25}
              fill="currentColor"
              aria-hidden="true"
            />

            <span className="text-xs font-semibold">
              Click to play
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

// CASE STUDY CONTENT

const flow = [
  [
    'Explore careers',
    'Search interests and job titles',
  ],
  [
    'Discover skills',
    'Explore career requirements',
  ],
  [
    'Find academic options',
    'Relevant UMD majors and courses',
  ],
];

const designDecisions = [
  [
    'Career-first search',
    'A direct starting point for students with a goal, but undecided students need guidance.',
  ],
  [
    'Three-column results',
    'Jobs, majors and courses are visible together, at the cost of a denser mobile layout.',
  ],
  [
    'External detail links',
    'Keep listings current without rebuilding them, even though students leave the platform.',
  ],
];

const changes = [
  {
    title: 'Clearer search inputs',
    before: 'Vague search and location labels.',
    after: 'Specific labels, example queries and input guidance.',
  },
  {
    title: 'Help within the experience',
    before: 'No Q&A or guidance on using search.',
    after: 'Added a Q&A and search tips.',
  },
];

const challenges = [
  [
    'Limited participants',
    'Three interviews and two expressions of interest were not enough to validate the experience broadly.',
  ],
  [
    'Slow API responses',
    'Searches could take 30–60 seconds, highlighting the need for loading feedback and caching.',
  ],
  [
    'Discontinued API',
    'I debugged responses in Insomnia and replaced an unavailable API to restore the integration.',
  ],
];

const nextSteps = [
  'Test with five UMD students and involve academic advisors.',
  'Improve search speed, loading and empty states, and make career examples interactive.',
  'Explain major matches and explore saving a shortlist for advising.',
];

// MAIN PROJECT PAGE

export function ProjectMajorDecisions() {
  return (
    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">
      <div className="max-w-6xl mx-auto">

        {/* BACK TO WORK */}

        <BackToMyWork className="inline-flex items-center gap-2 mb-8 px-5 py-3 rounded-full bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-800 dark:text-white hover:scale-105 transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500" />

        {/* PROJECT TITLE */}

        <header className="mb-8">
          <h1 className={`text-5xl md:text-6xl font-bold tracking-tight mb-4 ${gradient}`}>
            Major Decisions
          </h1>

          <p className={`${body} max-w-4xl mb-6`}>
            A career-first platform helping UMD students discover
            majors and courses based on the work they want to do.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {tags.map(tag => (
              <span
                key={tag}
                className="rounded-full px-4 py-2 bg-rose-400/15 text-rose-600 dark:text-rose-300 text-sm"
              >
                {tag}
              </span>
            ))}

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={pinkButton}
            >
              <Github size={18} />
              GitHub
            </a>

            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={pinkButton}
            >
              <ExternalLink size={18} />
              Live Demo
            </a>
          </div>
        </header>

        {/* VIDEO REPLACES HERO IMAGE */}

        <DemoPlayer />

        {/* PROJECT DETAILS */}

        <dl className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_.8fr_1.3fr] gap-6 py-7 border-y ${divider} my-10`}>
          <div>
            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              My Role
            </dt>

            <dd className="font-medium">
              UX/UI Designer &amp; Full-Stack Developer
            </dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Timeline
            </dt>

            <dd className="font-medium">
              December 2025 · 2 months
            </dd>
          </div>

          <div className="min-w-0">
            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Tools &amp; Technologies
            </dt>

            <dd className="space-y-1">
              {toolRows.map((row, i) => (
                <ProjectTools key={i} tools={row} />
              ))}
            </dd>
          </div>
        </dl>

        <div className="space-y-10 md:space-y-12">

          {/* PROBLEM AND SOLUTION */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <section className={`${glass} p-7`}>
              <h2 className={`text-2xl md:text-3xl font-bold tracking-tight ${gradient} mb-4`}>
                The Problem
              </h2>

              <p className={body}>
                UMD students have to piece together career and
                academic information across multiple resources
                when choosing a major.
              </p>
            </section>

            <section className={`${glass} p-7`}>
              <h2 className={`text-2xl md:text-3xl font-bold tracking-tight ${gradient} mb-4`}>
                The Solution
              </h2>

              <p className={body}>
                Start with a career, then work backward to the
                skills, majors and courses that can get
                students there.
              </p>
            </section>
          </div>

          {/* REFRAMING THE PROBLEM */}

          <section className="space-y-5">
            <h2 className={heading}>
              Rethinking the question
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-5 rounded-3xl border border-rose-300/30 dark:border-pink-400/20 bg-gradient-to-r from-rose-400/10 to-pink-400/10 p-7 md:p-10">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  Major-first approach
                </p>

                <h3 className="text-2xl font-semibold">
                  What should I major in?
                </h3>
              </div>

              <ArrowRight
                size={30}
                className="mx-auto rotate-90 md:rotate-0 text-rose-500"
                aria-hidden="true"
              />

              <div>
                <p className="text-sm text-rose-600 dark:text-rose-300 mb-3">
                  Career-first approach
                </p>

                <h3 className={`text-2xl font-semibold ${gradient}`}>
                  What career interests me?
                </h3>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-stretch gap-4">
              {flow.map(([title, description], i) => (
                <div key={title} className="contents">
                  <div
                    className={`flex-1 p-5 flex flex-col justify-center text-center ${
                      i === flow.length - 1
                        ? 'rounded-3xl bg-rose-400/10 border border-rose-300/30'
                        : glass
                    }`}
                  >
                    <h3
                      className={`text-lg font-semibold mb-2 ${
                        i === flow.length - 1
                          ? 'text-rose-600 dark:text-rose-300'
                          : 'text-gray-900 dark:text-white'
                      }`}
                    >
                      {title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-300">
                      {description}
                    </p>
                  </div>

                  {i < flow.length - 1 && (
                    <div className="flex items-center justify-center text-rose-500">
                      <ArrowRight
                        size={25}
                        className="rotate-90 md:rotate-0"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* RESEARCH */}

          <Section title="Research & Discovery">
            <p className={body}>
              Desk research and conversations revealed a gap:
              national career tools don't connect directly
              to UMD majors and courses.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                ['3', 'Interviews'],
                ['2', 'Additional expressions of interest'],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className={`${glass} p-5 text-center`}
                >
                  <p className={`text-4xl font-bold mb-2 ${gradient}`}>
                    {value}
                  </p>

                  <p className="text-gray-600 dark:text-gray-300">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <ZoomImage
              src={images.research}
              caption="Desk research — literature review, competitive analysis and student perspectives"
            />
          </Section>

          {/* USER FLOW AND DESIGN DECISIONS */}

          <Section title="User Flow & Design Decisions">
            <ZoomImage
              src={images.flow}
              caption="Career-first user flow and opportunities for improvement"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {designDecisions.map(([title, description]) => (
                <div key={title}>
                  <h3 className={`${subheading} mb-2`}>
                    {title}
                  </h3>

                  <p className={body}>
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          {/* LOW FIDELITY */}

          <Section title="Low Fidelity">
            <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-5 md:gap-6">
              <ZoomImage
                src={images.lowHome}
                caption="Landing page — low-fidelity wireframe"
                frame="bare"
              />

              <ZoomImage
                src={images.lowAbout}
                caption="About page — low-fidelity wireframe"
                frame="bare"
              />
            </div>
          </Section>

          {/* HIGH FIDELITY */}

          <Section title="High Fidelity">
            <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-5 md:gap-6">
              <ZoomImage
                src={images.highHome}
                caption="Landing page — high-fidelity design"
                frame="bare"
              />

              <ZoomImage
                src={images.highAbout}
                caption="About page — high-fidelity design"
                frame="bare"
              />
            </div>
          </Section>

          {/* HEURISTIC EVALUATION */}

          <Section title="Heuristic Evaluation">
            <p className={body}>
              My self-evaluation using Nielsen's heuristics
              identified three high-priority issues: slow search
              feedback, blank results and unclear major matches.
            </p>

            <ZoomImage
              src={images.heuristics}
              caption="Heuristic evaluation — usability issues, severity and proposed fixes"
            />
          </Section>

          {/* VERDICTS AND TESTING PLAN */}

          <Section title="Verdicts, Decisions & Testing Plan">
            <ZoomImage
              src={images.decisions}
              caption="Research verdict, design trade-offs and next-round testing plan"
            />

            <p className={body}>
              For the planned second round, I would track task
              completion, time on task and ease ratings with
              five UMD students.
            </p>
          </Section>

          {/* USER TESTING AND ITERATION */}

          <Section title="User Testing & Iteration">
            <p className={body}>
              Two informal usability sessions challenged my
              assumptions and led to these changes:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {changes.map(change => (
                <article
                  key={change.title}
                  className={`${glass} p-6`}
                >
                  <h3 className={`${subheading} mb-4`}>
                    {change.title}
                  </h3>

                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    Before
                  </p>

                  <p className={`${body} mb-3`}>
                    {change.before}
                  </p>

                  <p className="text-sm font-semibold text-rose-600 dark:text-rose-300 mb-1">
                    What I changed
                  </p>

                  <p className={body}>
                    {change.after}
                  </p>
                </article>
              ))}
            </div>

            <ZoomImage
              src={images.testing}
              caption="Usability testing — feedback, before and after, and next iteration"
            />
          </Section>

          {/* EXPANDABLE MIRO BOARD */}

          <section className={`border-t ${divider} pt-7`}>
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 [&::-webkit-details-marker]:hidden">
                <h2 className={heading}>
                  Research Board
                </h2>

                <ChevronDown
                  size={24}
                  className="text-rose-500 group-open:rotate-180 transition-transform"
                  aria-hidden="true"
                />
              </summary>

              <div className="mt-5 overflow-hidden rounded-2xl border border-gray-900/10 dark:border-white/10 bg-white">
                <iframe
                  src={miroUrl}
                  title="Major Decisions research and design process in Miro"
                  loading="lazy"
                  className="block w-full h-[420px] sm:h-[560px] md:h-[650px] border-0"
                  allowFullScreen
                />
              </div>
            </details>
          </section>

          {/* DEVELOPMENT AND CHALLENGES */}

          <Section title="Development & Challenges">
            <p className={body}>
              I built the responsive React application and
              integrated real career and academic data using
              two APIs.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {challenges.map(([title, description]) => (
                <div key={title}>
                  <h3 className={`${subheading} mb-2`}>
                    {title}
                  </h3>

                  <p className={body}>
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          {/* FINAL DEPLOYED SITE */}

          <section className={`border-t ${divider} pt-8 md:pt-10 space-y-6`}>
            <div className="flex flex-wrap items-center gap-4">
              <h2 className={heading}>
                Final Deployed Site
              </h2>

              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={pinkButton}
              >
                Explore the live site
                <ExternalLink size={18} />
              </a>
            </div>

            <ImageWithFallback
              src={images.final}
              alt="Major Decisions deployed site showing career, major and course search results"
              className="block w-full h-auto"
              loading="lazy"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-center">
              {[
                ['1,000+', 'Careers to explore'],
                ['20+', 'Reusable UI components'],
                ['2', 'API integrations'],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className={`text-4xl font-bold mb-2 ${gradient}`}>
                    {value}
                  </p>

                  <p className="text-gray-600 dark:text-gray-300">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* REFLECTION AND NEXT STEPS */}

          <Section title="Reflection">
            <p className={body}>
              I learned that relevant results aren't enough;
              students also need clear guidance, explanations
              and feedback when data fails. Next time, I would
              recruit earlier and test the search flow before
              building it.
            </p>

            <p className={body}>
              The platform works, but its effect on students'
              decisions still needs testing.
            </p>

            <h3 className={`${heading} pt-3`}>
              What's Next?
            </h3>

            <ul className={`${body} list-disc pl-6 space-y-2`}>
              {nextSteps.map(step => (
                <li key={step}>
                  {step}
                </li>
              ))}
            </ul>
          </Section>

        </div>

        {/* PROJECT NAVIGATION */}

        <ProjectNavigation />

      </div>
    </main>
  );
}
