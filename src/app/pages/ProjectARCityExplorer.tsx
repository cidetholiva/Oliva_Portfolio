import { useRef, useState, type PointerEvent } from 'react';
import { Play } from 'lucide-react';
import { ProjectTools } from '../components/ProjectTools';
import { BackToMyWork, ProjectNavigation } from '../components/ProjectNavigation';

const canvaDemo = 'https://www.canva.com/design/DAG_wCRN9d0/UNg2VACoaakvzfXBtE6GKA/view?embed';
const gameplayVideo = 'https://www.youtube.com/embed/I-SSN8KbXZ0';

const gradientText = 'bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent';

const sectionTitle = 'text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white';

const paragraph = 'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const divider = 'border-gray-900/10 dark:border-white/10';

const backButton = 'inline-flex items-center justify-center gap-2 mb-8 px-5 py-3 rounded-full bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-800 dark:text-white hover:scale-105 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500';


function DemoPlayer({
  title,
  url,
  youtube = false,
}: {
  title: string;
  url: string;
  youtube?: boolean;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const [dismissed, setDismissed] = useState(false);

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
    setDismissed(true);
    iframeRef.current?.focus();
  }

  const src = dismissed && youtube
    ? `${url}?autoplay=1&mute=1&playsinline=1`
    : url;

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-lg bg-black">

      <iframe
        ref={iframeRef}
        src={src}
        title={title}
        loading="eager"
        className="block w-full aspect-video border-0"
        allow={
          youtube
            ? 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen'
            : 'autoplay; fullscreen'
        }
        allowFullScreen
      />

      {/* Click to play cursor */}

      {!dismissed && (
        <button
          type="button"
          aria-label={
            youtube
              ? `Play ${title}`
              : `Reveal playback controls for ${title}`
          }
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
            <Play
              size={22}
              fill="currentColor"
            />

            <span className="whitespace-nowrap text-xs font-semibold">
              Click to play
            </span>

          </span>
        </button>
      )}

    </div>
  );
}


export function ProjectARCityExplorer() {
  return (
    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">

      <div className="max-w-6xl mx-auto">

        <BackToMyWork className={backButton} />

        {/* Project Introduction */}

        <header className="mb-8">

          <h1
            className={`text-5xl md:text-6xl font-bold tracking-tight mb-4 ${gradientText}`}
          >
            Stranded
          </h1>

          <p className={`${paragraph} max-w-4xl mb-6`}>
            A low-stress survival game that combines
            retro-inspired visuals, resource collection,
            and immersive audio in an approachable
            gameplay experience.
          </p>

          <div className="flex flex-wrap items-center gap-3">

            {[
              'Game Design',
              'Survival',
              'Unity',
              'Retro',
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


        {/* Hero Demo */}

        <div className="mb-8">

          <DemoPlayer
            title="Stranded preview"
            url={canvaDemo}
          />

        </div>


        {/* Project Details */}

        <dl
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-y ${divider} mb-12`}
        >

          <div>

            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              My Role
            </dt>

            <dd className="font-medium">
              Game Developer & Designer
            </dd>

          </div>

          <div>

            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Timeline
            </dt>

            <dd className="font-medium">
              October 2024 – November 2024
            </dd>

          </div>

          <div>

            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Deliverable
            </dt>

            <dd className="font-medium">
              Survival game
            </dd>

          </div>

          <div>

            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-1">
              Tools
            </dt>

            <dd>
              <ProjectTools
                tools={[
                  'Unity',
                  'C#',
                  'Canva',
                ]}
              />
            </dd>

          </div>

        </dl>


        {/* Project Content */}

        <div className="space-y-12 md:space-y-16">

          {/* Concept & Experience */}

          <section className="grid md:grid-cols-2 gap-6 md:gap-10">

            <div>

              <h2
                className={`text-2xl md:text-3xl font-bold tracking-tight mb-3 ${gradientText}`}
              >
                The Concept
              </h2>

              <p className={paragraph}>
                Stranded explores a more approachable
                take on survival games, bringing together
                pixelated visuals, resource collection,
                and a retro-inspired soundscape.
                The goal was to keep the experience
                engaging without overwhelming players.
              </p>

            </div>

            <div>

              <h2
                className={`text-2xl md:text-3xl font-bold tracking-tight mb-3 ${gradientText}`}
              >
                The Experience
              </h2>

              <p className={paragraph}>
                Players collect resources, manage their
                time, and work toward surviving in the
                game's environment. They can switch
                between first-person and third-person
                views, while music and sound effects
                provide feedback as they interact with
                the world.
              </p>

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
                  title: 'Gameplay Development',
                  detail:
                    'Built the core gameplay systems in Unity and C#, including player controls, resource pickups, real-time timers, win/lose states, and camera switching.',
                },
                {
                  title: 'Character & Animal Assets',
                  detail:
                    'Created and implemented character and animal assets, set up their hierarchy and tags, and configured how they interact with the player.',
                },
                {
                  title: 'Audio Design',
                  detail:
                    'Designed 8-bit-style background music and custom sound effects. Used Unity AudioSource components and scripts to trigger sounds when players collect resources.',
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


          {/* Gameplay Demo */}

          <section>

            <h2 className={`${sectionTitle} mb-5`}>
              Gameplay Demo
            </h2>

            <DemoPlayer
              title="Stranded gameplay video"
              url={gameplayVideo}
              youtube
            />

          </section>


          {/* Reflection */}

          <section className={`border-t ${divider} pt-10`}>

            <h2 className={`${sectionTitle} mb-3`}>
              Reflection
            </h2>

            <p className={`${paragraph} max-w-4xl mb-4`}>
              This project strengthened my skills in
              game mechanics, C# scripting, audio
              integration, and interaction design.
              I learned how closely game logic, sound
              design, and player feedback need to work
              together to create an engaging experience.
            </p>

            <p className={`${paragraph} max-w-4xl`}>
              With more time, I would expand the survival
              systems, introduce additional obstacles,
              and refine the audio and interaction
              feedback to deepen immersion.
            </p>

          </section>

        </div>


        {/* Back to Work & Next Project */}

        <ProjectNavigation />

      </div>

    </main>
  );
}

export default ProjectARCityExplorer;