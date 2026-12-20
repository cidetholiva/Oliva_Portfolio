import { useRef, useState, type PointerEvent } from 'react';
import { Play, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ProjectTools } from '../components/ProjectTools';
import {
  BackToMyWork,
  ProjectNavigation,
} from '../components/ProjectNavigation';

const cdn =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/';

const heroImage = `${cdn}0158a42b-7598-4ecd-946c-201dbfff7585_rw_1200.png?h=c1b0aef12d3084338a13d26f9893c416`;

const reelVideo = 'https://www.youtube.com/embed/yPTSh-KYtKo';

const unityImages = [
  {
    src: `${cdn}ea45af8f-26db-4e5b-ac61-c68089f25c80_rw_1920.png?h=8e97e2e82888495ad06cc427f1fbce0d`,
    alt: 'Unity development progress — view 1',
  },
  {
    src: `${cdn}64292b1d-e4e6-463a-acd4-4fd56b3696ce_rw_1920.png?h=feda7dc518b405ca67eeed4e72d174c9`,
    alt: 'Unity development progress — view 2',
  },
  {
    src: `${cdn}fa8a7e79-3492-45af-8a60-2fd621f53526_rw_1920.png?h=a556dbe866f1e3d5f0cf7fba60992d43`,
    alt: 'Unity development progress — view 3',
  },
];

const gradientText =
  'bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent';

const sectionTitle =
  'text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white';

const paragraph =
  'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const divider =
  'border-gray-900/10 dark:border-white/10';

const backButton =
  'inline-flex items-center justify-center gap-2 mb-8 px-5 py-3 rounded-full bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-800 dark:text-white hover:scale-105 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500';

/* YouTube Video Player */

function ReelPlayer() {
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
            ? `${reelVideo}?autoplay=1&mute=1&playsinline=1`
            : reelVideo
        }
        title="Zideth's Saga quick reel"
        loading="eager"
        className="block w-full aspect-video border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
      />

      {!playing && (
        <button
          type="button"
          aria-label="Play Zideth's Saga quick reel"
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

/* Zoomable Images */

function ZoomableImage({
  src,
  alt,
  caption = alt,
  wide = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  wide?: boolean;
}) {
  return (
    <figure className="min-w-0">
      <Dialog.Root>

        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label={`Enlarge ${alt}`}
            className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl shadow-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500"
          >
            <ImageWithFallback
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              className={
                wide
                  ? 'block w-full aspect-video object-cover object-center'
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

/* Project Page */

export function ProjectVRMeditation() {
  return (
    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">

      <div className="max-w-6xl mx-auto">

        <BackToMyWork className={backButton} />

        {/* Project Heading */}

        <header className="mb-8">

          <h1 className={`text-5xl md:text-6xl font-bold tracking-tight mb-4 ${gradientText}`}>
            Zideth's Saga
          </h1>

          <p className={`${paragraph} max-w-4xl mb-6`}>
            An open-world VR adventure built around exploration,
            hands-on interactions, and the freedom to discover
            a virtual island at your own pace.
          </p>

          <div className="flex flex-wrap items-center gap-3">

            {[
              'Virtual Reality',
              'Game Design',
              'Open World',
              'Exploration',
            ].map(tag => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-rose-400/15 text-rose-600 dark:text-rose-300 text-sm"
              >
                {tag}
              </span>
            ))}

          </div>

        </header>

        {/* Cover Image */}

        <div className="mb-8">
          <ZoomableImage
            src={heroImage}
            alt="Zideth's Saga game cover"
            wide
          />
        </div>

        {/* Project Details */}

        <dl className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-y ${divider} mb-12`}>

          <div>
            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              My Role
            </dt>

            <dd className="font-medium">
              Solo Developer & Designer
            </dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Timeline
            </dt>

            <dd className="font-medium">
              October 2024
            </dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Deliverable
            </dt>

            <dd className="font-medium">
              Open-world VR game
            </dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-1">
              Tools
            </dt>

            <dd>
              <ProjectTools tools={['Unity', 'Blender']} />
            </dd>
          </div>

        </dl>

        <div className="space-y-12 md:space-y-16">

          {/* Concept & Experience */}

          <section className="grid md:grid-cols-2 gap-6 md:gap-10">

            <div>
              <h2 className={`text-2xl md:text-3xl font-bold tracking-tight mb-3 ${gradientText}`}>
                The Concept
              </h2>

              <p className={paragraph}>
                For my Intro to Immersive Media final project,
                I wanted to create an open-world experience that
                encouraged curiosity and exploration. Inspired by
                the freedom of adventure games like The Legend of
                Zelda, I designed my own island for players to explore.
              </p>
            </div>

            <div>
              <h2 className={`text-2xl md:text-3xl font-bold tracking-tight mb-3 ${gradientText}`}>
                The Experience
              </h2>

              <p className={paragraph}>
                Players can explore the island at their own pace,
                pick up and throw objects, and search for hidden
                treasure. As my first VR and Unity project, I
                focused on making the interactions approachable
                while learning how to build a spatial experience.
              </p>
            </div>

          </section>

          {/* Quick Reel */}

          <section>
            <h2 className={`${sectionTitle} mb-5`}>
              Quick Reel
            </h2>

            <div className="relative overflow-hidden rounded-2xl shadow-lg bg-black">
              <ReelPlayer />
            </div>
          </section>

          {/* Design & Development */}

          <section className={`border-t ${divider} pt-10`}>

            <h2 className={`${sectionTitle} mb-5`}>
              Design & Development
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              {[
                {
                  title: 'World Building',
                  detail:
                    'Built the island environment using over 60 assets from the Unity Asset Store, alongside custom 3D models created in Blender.',
                },
                {
                  title: 'VR Interactions',
                  detail:
                    'Set up XR, the VR camera and hand presence in Unity. Implemented grab and direct interactables to let players pick up and throw objects.',
                },
                {
                  title: 'Audio Design',
                  detail:
                    'Added music and sound effects to support exploration and make the virtual environment feel more immersive.',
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

          {/* Unity Progress Images */}

          <section>

            <h2 className={`${sectionTitle} mb-3`}>
              Unity Development Process
            </h2>

            <p className={`${paragraph} max-w-4xl mb-6`}>
              A look at the development process in Unity as
              I built the island environment and tested the
              VR experience.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">

              {unityImages.map(image => (

                <ZoomableImage
                  key={image.src}
                  {...image}
                  wide
                />

              ))}

            </div>

          </section>

          {/* Reflection */}

          <section className={`border-t ${divider} pt-10`}>

            <h2 className={`${sectionTitle} mb-3`}>
              Reflection
            </h2>

            <p className={`${paragraph} max-w-4xl mb-4`}>
              This project introduced me to VR development,
              spatial design, physics-based interactions,
              and the importance of intuitive controls and
              audio in immersive environments.
            </p>

            <p className={`${paragraph} max-w-4xl`}>
              With more time, I would expand the island with
              additional areas, interactive challenges and
              environmental storytelling, refine the physics,
              and explore multiplayer features.
            </p>

          </section>

        </div>

        <ProjectNavigation />

      </div>
    </main>
  );
}

export default ProjectVRMeditation;