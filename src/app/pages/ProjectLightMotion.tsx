import { useState } from 'react';
import { ArrowRight, ExternalLink, Github, Play, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ProjectTools } from '../components/ProjectTools';
import { BackToMyWork, ProjectNavigation } from '../components/ProjectNavigation';

const heroImage =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/b54951f0-6e77-4276-a18e-6e8261cab228_rw_1920.png?h=4fbc19c9d7586a4af5c0c40236c9a694';

const videoUrl =
  'https://www.youtube.com/embed/d_tNHaiYssI';

const deckUrl =
  'https://www.canva.com/design/DAHeQA27YxY/Nl0L7bUSGaOK5pZP2AgXuw/view';

const tags = [
  'Product Design',
  'AR',
  'Interaction Design',
  'Fitness',
];

const tools = [
  'JavaScript',
  'MediaPipe',
  'Figma Make',
  'Vercel',
];

const flow = [
  {
    title: 'Choose a workout',
    description: 'Select the activity.',
  },
  {
    title: 'Track movement',
    description: 'Capture pose data with the camera.',
  },
  {
    title: 'Replay the movement',
    description: 'View an AR workout buddy.',
  },
];

const process = [
  {
    title: 'Exploring social presence',
    description:
      'I designed the main workout flow around a simple camera-based interaction to reduce barriers to using the prototype.',
  },
  {
    title: 'Prototyping the AR interaction',
    description:
      'I experimented with MediaPipe Pose, JavaScript, and recorded motion data to replay a simplified human figure over a camera feed.',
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

const glass =
  'bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/50 dark:border-white/10 rounded-3xl';

const pinkButton =
  'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-500/25 hover:scale-105 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500';

const backButton =
  'inline-flex items-center justify-center gap-2 mb-8 px-5 py-3 rounded-full bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-800 dark:text-white hover:scale-105 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500';


/* Hero image */

function HeroImage() {
  return (
    <Dialog.Root>

      <Dialog.Trigger asChild>

        <button
          type="button"
          aria-label="Enlarge Gymify AR project cover"
          className="group relative block w-full aspect-video overflow-hidden rounded-2xl shadow-lg cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500"
        >

          <ImageWithFallback
            src={heroImage}
            alt="Gymify AR project cover"
            className="block w-full h-full object-cover"
          />

          <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-black/75 px-4 py-3 text-left text-sm font-medium text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity duration-200">
            Gymify AR — fitness prototype
          </span>

        </button>

      </Dialog.Trigger>


      <Dialog.Portal>

        <Dialog.Overlay className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-sm" />

        <Dialog.Content className="fixed left-1/2 top-1/2 z-[201] w-[94vw] max-w-[1400px] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-neutral-950 text-white shadow-2xl outline-none">

          <div className="flex items-center justify-between gap-4 px-4 py-3">

            <Dialog.Title className="font-medium">
              Gymify AR — fitness prototype
            </Dialog.Title>

            <Dialog.Description className="sr-only">
              Enlarged project cover. Press Escape or the close
              button to return.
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

          <div className="flex h-[76dvh] items-center justify-center overflow-hidden px-2 pb-3 sm:px-4 sm:pb-4">

            <ImageWithFallback
              src={heroImage}
              alt="Gymify AR project cover"
              className="h-full w-full object-contain rounded-xl"
            />

          </div>

        </Dialog.Content>

      </Dialog.Portal>

    </Dialog.Root>
  );
}


/* Video player */

function DemoPlayer() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl shadow-lg bg-black">

      {playing ? (

        <iframe
          src={videoUrl + '?autoplay=1&playsinline=1'}
          title="Gymify AR prototype walkthrough"
          className="block w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />

      ) : (

        <button
          type="button"
          aria-label="Play Gymify AR prototype walkthrough"
          onClick={() => setPlaying(true)}
          className="group relative block w-full h-full overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-rose-500"
        >

          <ImageWithFallback
            src="https://i.ytimg.com/vi/d_tNHaiYssI/hqdefault.jpg"
            alt="Gymify AR prototype walkthrough"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />

          <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/45" />

          <span className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xl shadow-rose-500/30 transition-transform duration-200 group-hover:scale-110 group-focus-visible:scale-110">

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


/* Main project page */

export function ProjectLightMotion() {
  return (
    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">

      <div className="max-w-6xl mx-auto">

        <BackToMyWork className={backButton} />


        {/* Project header */}

        <header className="mb-8">

          <h1 className={`text-5xl md:text-6xl font-bold tracking-tight mb-4 ${gradientText}`}>
            Gymify AR
          </h1>

          <p className={`${paragraph} max-w-4xl mb-6`}>
            An AR fitness prototype that makes solo workouts feel more
            social through shared virtual workout experiences.
          </p>

          <div className="flex flex-wrap items-center gap-3">

            {tags.map(tag => (

              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-rose-400/15 text-rose-600 dark:text-rose-300 text-sm"
              >
                {tag}
              </span>

            ))}

            <a
              href="https://github.com/cidetholiva/GymifyAR_"
              target="_blank"
              rel="noopener noreferrer"
              className={pinkButton}
            >
              <Github size={18} />
              GitHub
            </a>

            <a
              href="https://gymify-ar.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={pinkButton}
            >
              <ExternalLink size={18} />
              Live Demo
            </a>

          </div>

        </header>


        {/* Hero image */}

        <div className="mb-8">
          <HeroImage />
        </div>


        {/* Project details */}

        <dl className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-y ${divider} mb-12`}>

          <div>

            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              My Role
            </dt>

            <dd className="font-medium">
              Designer &amp; Prototyper
            </dd>

          </div>

          <div>

            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Timeline
            </dt>

            <dd className="font-medium">
              December 2025 · 1 week
            </dd>

          </div>

          <div>

            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Deliverable
            </dt>

            <dd className="font-medium">
              AR fitness prototype
            </dd>

          </div>

          <div>

            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-1">
              Tools
            </dt>

            <dd>
              <ProjectTools tools={tools} />
            </dd>

          </div>

        </dl>


        {/* Product case study */}

        <div className="space-y-14">


          {/* Problem and Solution */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <section className={`${glass} p-7`}>

              <h2 className={`text-2xl md:text-3xl font-bold mb-4 ${gradientText}`}>
                The Problem
              </h2>

              <p className={paragraph}>
                Working out alone can feel less motivating, especially
                when friends and family live far away. I wanted to
                explore how social presence could make exercise more
                engaging.
              </p>

            </section>


            <section className={`${glass} p-7`}>

              <h2 className={`text-2xl md:text-3xl font-bold mb-4 ${gradientText}`}>
                The Solution
              </h2>

              <p className={paragraph}>
                I prototyped an AR workout experience that uses recorded
                movement to create an AR workout buddy, allowing people
                to imagine exercising alongside someone else in their
                own space.
              </p>

            </section>

          </div>


          {/* Rethinking the experience */}

          <section>

            <h2 className={`${sectionTitle} mb-5`}>
              Rethinking the experience
            </h2>

            <div className="rounded-3xl bg-gradient-to-r from-rose-400/10 to-pink-400/10 border border-rose-300/20 dark:border-pink-400/20 p-7 md:p-10">

              <div className="grid grid-cols-1 md:grid-cols-[1fr_48px_1fr] items-start gap-5">

                <div className="text-center md:text-left">

                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                    Solo exercise
                  </p>

                  <h3 className="text-2xl font-semibold leading-snug text-gray-800 dark:text-white">
                    Follow a workout alone
                  </h3>

                </div>


                <div className="flex justify-center self-center text-rose-500">

                  <ArrowRight
                    size={30}
                    className="rotate-90 md:rotate-0"
                    aria-hidden="true"
                  />

                </div>


                <div className="text-center md:text-left">

                  <p className="text-sm text-rose-600 dark:text-rose-300 mb-3">
                    Social presence
                  </p>

                  <h3 className={`text-2xl font-semibold leading-snug ${gradientText}`}>
                    Work out alongside someone
                  </h3>

                </div>

              </div>

            </div>

          </section>


          {/* User flow */}

          <section>

            <h2 className={`${sectionTitle} mb-5`}>
              How it works
            </h2>

            <div className="flex flex-col md:flex-row items-stretch gap-4">

              {flow.map((step, index) => {

                const isLast = index === flow.length - 1;

                return (

                  <div
                    key={step.title}
                    className="contents"
                  >

                    <div className={`flex-1 min-w-0 rounded-3xl p-6 text-center flex flex-col justify-center ${
                      isLast
                        ? 'bg-rose-400/15 dark:bg-rose-400/10 border border-rose-300/30'
                        : glass
                    }`}>

                      <h3 className={`text-xl font-semibold mb-2 ${
                        isLast
                          ? 'text-rose-600 dark:text-rose-300'
                          : 'text-gray-900 dark:text-white'
                      }`}>
                        {step.title}
                      </h3>

                      <p className="text-base text-gray-600 dark:text-gray-300">
                        {step.description}
                      </p>

                    </div>


                    {!isLast && (

                      <div className="flex shrink-0 items-center justify-center text-rose-500">

                        <ArrowRight
                          size={25}
                          className="rotate-90 md:rotate-0"
                          aria-hidden="true"
                        />

                      </div>

                    )}

                  </div>

                );

              })}

            </div>

          </section>


          {/* Design process */}

          <section>

            <h2 className={`${sectionTitle} mb-5`}>
              Design Process
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {process.map(item => (

                <div key={item.title}>

                  <h3 className="text-xl font-semibold mb-2">
                    {item.title}
                  </h3>

                  <p className={paragraph}>
                    {item.description}
                  </p>

                </div>

              ))}

            </div>

          </section>


          {/* Pitch deck — no external link */}

          <section>

            <h2 className={`${sectionTitle} mb-5`}>
              Pitch Deck
            </h2>

            <div className="relative w-full aspect-video overflow-hidden rounded-2xl shadow-lg">

              <iframe
                src={deckUrl + '?embed'}
                title="Gymify AR pitch deck"
                loading="lazy"
                className="absolute inset-0 block w-full h-full border-0"
                allow="fullscreen"
                allowFullScreen
              />

            </div>

          </section>


          {/* Final prototype — no description */}

          <section>

            <h2 className={`${sectionTitle} mb-5`}>
              Final Prototype
            </h2>

            <DemoPlayer />

          </section>


          {/* Outcome */}

          <section>

            <h2 className={`${sectionTitle} mb-5`}>
              What I Built
            </h2>

            <p className={`${paragraph} max-w-4xl`}>
              The prototype demonstrates a live camera feed, an AR
              overlay, and the core workout interaction. Sharing
              libraries and multiplayer features are future concepts,
              not released features.
            </p>

          </section>


          {/* Reflection */}

          <section className={`border-t ${divider} pt-8`}>

            <h2 className={`${sectionTitle} mb-5`}>
              Reflection
            </h2>

            <p className={`${paragraph} max-w-4xl`}>
              Gymify AR pushed me to think about how movement, social
              connection, and interface design can work together in
              immersive experiences.
            </p>


            {/* Matching section heading size */}

            <h3 className={`${sectionTitle} mt-8 mb-5`}>
              What's next?
            </h3>

            <p className={`${paragraph} max-w-4xl`}>
              Explore workout recording libraries, real-time statistics,
              and asynchronous social challenges.
            </p>

          </section>

        </div>


        {/* Bottom navigation */}

        <ProjectNavigation />

      </div>

    </main>
  );
}

export default ProjectLightMotion;