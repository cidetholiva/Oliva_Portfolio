import { useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Github, Play, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ProjectTools } from '../components/ProjectTools';
import { ProjectNavigation } from '../components/ProjectNavigation';

const cdn = 'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/';

const gameCover = `${cdn}3f5f8a0b-02ae-4f57-b92b-c88091e40076_rw_1200.png?h=6168328fc51fd72e6c8afd0b29e693f8`;

const previousGameplayGif = `${cdn}3a99dc3e-6cd9-457c-a966-47790bab898e_rw_1920.gif?h=5bfcdae4e4d7f477a71edc17e6de10e8`;

const gameFlowDiagram = `${cdn}625c86cf-0470-4fca-a036-a0effbdb4109_rw_1920.png?h=409fa200e461f7221e5aa55b762bd79e`;

const gameplayVideo = 'https://www.youtube.com/embed/sQHol1GHMfg';

const githubUrl = 'https://github.com/cidetholiva/IMDead_Final.git';

const mockups = [
  {
    src: `${cdn}373825a9-a896-4ceb-8ad7-ec8c09192888_rw_1200.jpeg?h=710f0f4fd218f8eaaaf0ec710b162d33`,
    alt: 'I.M. Dead VR experience mockup',
  },
  {
    src: `${cdn}8403d7c8-92f7-446e-8ebf-4e3ea629950e_rw_600.jpeg?h=00a86e039a8b476c039e1afab80365e9`,
    alt: 'I.M. Dead gameplay mockup',
  },
];

const gradientText =
  'bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent';

const sectionTitle =
  'text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white';

const paragraph =
  'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const divider = 'border-gray-900/10 dark:border-white/10';

const pinkButton =
  'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-500/25 hover:scale-105 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500';

const backButton =
  'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-800 dark:text-white hover:scale-105 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500';

function GameplayPlayer() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const [playing, setPlaying] = useState(false);

  function moveCursor(event: PointerEvent<HTMLButtonElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();

    const radius = 60;
    const x = Math.min(
      Math.max(radius, event.clientX - bounds.left),
      Math.max(radius, bounds.width - radius)
    );
    const y = Math.min(
      Math.max(radius, event.clientY - bounds.top),
      Math.max(radius, bounds.height - radius)
    );

    if (cursorRef.current) {
      cursorRef.current.style.left = `${x}px`;
      cursorRef.current.style.top = `${y}px`;
    }
  }

  function revealPlayer() {
    setPlaying(true);
    iframeRef.current?.focus();
  }

  return (
    <>
      <iframe
        ref={iframeRef}
        src={
          playing
            ? `${gameplayVideo}?autoplay=1&mute=1&playsinline=1`
            : gameplayVideo
        }
        title="I.M. Dead gameplay video"
        loading="eager"
        className="block w-full aspect-video border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
      />

      {!playing && (
        <button
          type="button"
          aria-label="Play I.M. Dead gameplay video"
          className="group/cursor absolute inset-0 z-10 hidden w-full cursor-none border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-rose-500 [@media(hover:hover)_and_(pointer:fine)]:block"
          onPointerEnter={moveCursor}
          onPointerMove={moveCursor}
          onClick={revealPlayer}
        >
          <span
            ref={cursorRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 scale-75 flex-col items-center justify-center gap-1 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xl shadow-rose-500/30 opacity-0 transition-[opacity,scale] duration-150 group-hover/cursor:scale-100 group-hover/cursor:opacity-100 group-focus-visible/cursor:scale-100 group-focus-visible/cursor:opacity-100"
          >
            <Play size={22} fill="currentColor" />

            <span className="whitespace-nowrap text-xs font-semibold">
              Click to play
            </span>
          </span>
        </button>
      )}
    </>
  );
}

function ZoomableImage({
  src,
  alt,
  caption = alt,
  banner = false,
  fill = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  banner?: boolean;
  fill?: boolean;
}) {
  return (
    <figure
      className={
        fill
          ? 'min-w-0 md:absolute md:inset-0'
          : 'min-w-0'
      }
    >
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label={`Enlarge ${alt}`}
            className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl shadow-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 ${
              fill ? 'md:h-full' : ''
            }`}
          >
            <ImageWithFallback
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              className={
                banner
                  ? 'block w-full aspect-video object-cover object-center'
                  : fill
                    ? 'block w-full h-auto object-contain md:h-full md:object-cover md:object-center'
                    : 'block w-full h-auto object-contain'
              }
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 bg-black/80 px-3 py-3 text-sm font-medium text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity duration-200"
            >
              {caption}
            </span>

          </button>
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-sm" />

          <Dialog.Content className="fixed top-1/2 left-1/2 z-[201] w-[94vw] max-w-[1400px] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-neutral-950 text-white shadow-2xl outline-none">

            <div className="flex items-center justify-between gap-4 p-4">
              <Dialog.Title className="text-sm md:text-base font-medium">
                {alt}
              </Dialog.Title>

              <Dialog.Description className="sr-only">
                Enlarged project image. Use Escape or the close button to return.
              </Dialog.Description>

              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close image"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 shrink-0"
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </Dialog.Close>
            </div>

            <div className="h-[76dvh] flex items-center justify-center px-3 pb-4">
              <ImageWithFallback
                src={src}
                alt={alt}
                className="block w-full h-full object-contain"
              />
            </div>

          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </figure>
  );
}

export function ProjectDreamscape() {
  return (
    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">

      <div className="max-w-6xl mx-auto">

        <Link to="/#work" className={`${backButton} mb-8`}>
          <ArrowLeft size={18} aria-hidden="true" />
          Back to My Work
        </Link>

        <header className="mb-8">

          <h1 className={`text-5xl md:text-6xl font-bold tracking-tight mb-4 ${gradientText}`}>
            I.M. Dead
          </h1>

          <p className={`${paragraph} max-w-4xl mb-6`}>
            A VR escape room horror game set in the haunted halls of A.V. Williams
            at the University of Maryland, blending interactive puzzles with a
            supernatural mystery.
          </p>

          <div className="flex flex-wrap items-center gap-3">

            {['Virtual Reality', 'Game Design', 'Horror', 'Escape Room'].map(tag => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-rose-400/15 text-rose-600 dark:text-rose-300 text-sm"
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
              <Github size={18} aria-hidden="true" />
              GitHub
            </a>

          </div>
        </header>

        <div className="mb-8 w-full">
          <ZoomableImage
            src={gameCover}
            alt="I.M. Dead VR escape room game cover"
            banner
          />
        </div>

        <dl className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-y ${divider} mb-12`}>

          <div>
            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              My Role
            </dt>

            <dd className="font-medium">
              VR Developer & Game Designer
            </dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Timeline
            </dt>

            <dd className="font-medium">
              Sept. 2025 – Dec. 2025
            </dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Deliverable
            </dt>

            <dd className="font-medium">
              VR escape room game
            </dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-1">
              Tools
            </dt>

            <dd>
              <ProjectTools
                tools={['Unity', 'C#', 'Blender', 'Mixamo']}
              />
            </dd>
          </div>

        </dl>

        <div className="space-y-12 md:space-y-16">

          <section className="grid md:grid-cols-2 gap-6 md:gap-10">

            <div>
              <h2 className={`text-2xl md:text-3xl font-bold tracking-tight mb-3 ${gradientText}`}>
                The Concept
              </h2>

              <p className={paragraph}>
                I.M. Dead combines local campus lore and escape room mechanics
                in a haunted university building. The team used timed challenges,
                clues and an unfolding story to create an interactive horror
                experience.
              </p>
            </div>

            <div>
              <h2 className={`text-2xl md:text-3xl font-bold tracking-tight mb-3 ${gradientText}`}>
                The Experience
              </h2>

              <p className={paragraph}>
                Players explore three scenes, follow clues from the ghost character
                Marie, and complete tasks before time runs out. Each scene advances
                the mystery, while success and game over states reflect the
                player's progress.
              </p>
            </div>

          </section>

          {/* Game Mockups — aligned image and GIF heights */}

          <section>

            <h2 className={`${sectionTitle} mb-5`}>
              Game Mockups
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 items-start">

              {/* Left column */}

              <div className="min-w-0 flex flex-col gap-5 md:gap-6 md:self-stretch">

                <ZoomableImage {...mockups[0]} />

                <div className="relative min-w-0 md:flex-1 md:min-h-0">

                  <ZoomableImage
                    src={previousGameplayGif}
                    alt="Animated I.M. Dead gameplay preview"
                    fill
                  />

                </div>

              </div>

              {/* Right column */}

              <ZoomableImage {...mockups[1]} />

            </div>

          </section>

          {/* Gameplay Demo */}

          <section>

            <h2 className={`${sectionTitle} mb-5`}>
              Gameplay Demo
            </h2>

            <div className="relative overflow-hidden rounded-2xl shadow-lg bg-black">
              <GameplayPlayer />
            </div>

          </section>

          {/* Contributions */}

          <section className={`border-t ${divider} pt-10`}>

            <h2 className={`${sectionTitle} mb-5`}>
              My Contributions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              {[
                {
                  title: 'Game & Character Design',
                  detail:
                    'Designed the main menu and rules screen, and created and rigged character assets using Blender and Mixamo.',
                },
                {
                  title: 'Gameplay Development',
                  detail:
                    'Scripted interactive tasks, scene progression, completion conditions and success/failure states in Unity using C#.',
                },
                {
                  title: 'Audio & Immersion',
                  detail:
                    'Integrated text-to-speech dialogue, music, ambient audio and action-triggered sound effects to support suspense and player feedback.',
                },
              ].map(item => (

                <div
                  key={item.title}
                  className="rounded-2xl p-6 bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10"
                >

                  <h3 className="text-xl font-semibold mb-2">
                    {item.title}
                  </h3>

                  <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                    {item.detail}
                  </p>

                </div>

              ))}

            </div>

          </section>

          {/* Game Flow Diagram */}

          <section>

            <h2 className={`${sectionTitle} mb-3`}>
              Game Flow Diagram
            </h2>

            <p className={`${paragraph} mb-6 max-w-4xl`}>
              We mapped the narrative, clues, timed tasks, transitions and
              success or game over states before implementation. The flow diagram
              helped us plan the logic connecting all three scenes.
            </p>

            <ZoomableImage
              src={gameFlowDiagram}
              alt="I.M. Dead game flow diagram showing the three scenes and success or game over paths"
              caption="Game flow diagram"
            />

          </section>

          {/* Implementation */}

          <section className={`border-t ${divider} pt-10`}>

            <h2 className={`${sectionTitle} mb-5`}>
              Implementation
            </h2>

            <p className={`${paragraph} mb-6 max-w-4xl`}>
              I focused on the development and debugging of Scenes 1 and 3,
              integrating interactive objects, task logic, audio cues and
              transitions into the VR experience.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div className="rounded-2xl p-6 bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10">

                <h3 className="text-xl font-semibold mb-2">
                  Scene 1 — Classroom
                </h3>

                <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                  Marie introduces herself and provides a laptop clue. The player
                  solves the password puzzle to progress to the next scene.
                </p>

              </div>

              <div className="rounded-2xl p-6 bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10">

                <h3 className="text-xl font-semibold mb-2">
                  Scene 3 — Bathroom
                </h3>

                <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                  The final scene combines the mystery's reveal with a basketball
                  challenge, bringing together narrative and interaction logic.
                </p>

              </div>

            </div>

          </section>

          {/* Reflection */}

          <section className={`border-t ${divider} pt-10`}>

            <h2 className={`${sectionTitle} mb-3`}>
              Reflection
            </h2>

            <p className={`${paragraph} max-w-4xl mb-4`}>
              This project strengthened my experience with VR development, C#
              scripting, scene-based logic and debugging. I learned how pacing,
              sound and player feedback work together to create tension and
              guide players through an immersive game.
            </p>

            <p className={`${paragraph} max-w-4xl`}>
              With more time, I'd explore additional puzzles, environmental
              storytelling, more sophisticated character behavior and multiplayer
              co-op mechanics.
            </p>

          </section>

        </div>

        {/* Shared Project Navigation */}

        <div className={`mt-12 pt-8 border-t ${divider}`}>
          <ProjectNavigation />
        </div>

      </div>
    </main>
  );
}

export default ProjectDreamscape;