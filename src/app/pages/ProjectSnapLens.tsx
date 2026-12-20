import { useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Play, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ProjectTools } from '../components/ProjectTools';
import { ProjectNavigation } from '../components/ProjectNavigation';

const cdn = 'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/';

const lensUrl =
  'https://www.snapchat.com/lens/59a95e898d5f4e8b94dd1cd0273f651e?type=SNAPCODE&metadata=01';

const filterDemo =
  'https://www.canva.com/design/DAHDkgAbp7k/J3se-cMMTa60LXD_s5mNFA/view';

const studioDemo =
  'https://www.canva.com/design/DAHeOzojfZc/hmceK19DQ9dcRF14BjLLqA/view';

const demoVideos = import.meta.glob<string>('../assets/snaplens/*.mp4', {
  eager: true,
  query: '?url',
  import: 'default',
});

const filterVideo = demoVideos['../assets/snaplens/snapchat-filter-demo.mp4'];
const studioVideo = demoVideos['../assets/snaplens/snapchat-studio-demo.mp4'];

const mockupImage = `${cdn}cd5b3af0-731a-4b9b-a901-6e293fd7534d_rw_1200.jpeg?h=61db3a435076f8f093956dc8a41bc227`;

const walkthroughImage = `${cdn}07138f1a-1021-4731-bc28-f5c05ce6a502_rw_1200.png?h=af961ed157e1497b46ef591225bc1a14`;

const blenderImages = [
  {
    src: `${cdn}532f9279-4cd5-464f-a1bb-08ffcbc83c12_rw_1920.png?h=b42d54ab843d74fbdb6a8f161ed49f52`,
    alt: 'Texture painting the frog character in Blender',
  },
  {
    src: `${cdn}a8064c8d-300a-4535-993d-654b12910ed0_rw_1920.png?h=44d59ff9ef1c289918cca2120c8de753`,
    alt: 'Perspective view of the textured 3D character',
  },
  {
    src: `${cdn}a59c0aba-b15a-45a1-a035-aea21ae53d93_rw_1920.png?h=c2f632b816746f2850db2dad46579289`,
    alt: 'Editing the character mesh in Blender',
  },
  {
    src: `${cdn}878d801e-4a00-4d7f-bdd1-180d05fe1e4f_rw_1920.png?h=4acfbed5bded0bccf919795ce69f0c9a`,
    alt: 'Front view of the finished frog character',
  },
];

const steps = [
  {
    title: 'Blender',
    description: 'Created and textured a playful 3D frog character.',
  },
  {
    title: 'Mixamo',
    description: 'Rigged the character to prepare it for movement.',
  },
  {
    title: 'Lens Studio',
    description: 'Connected the rig to tracked body joints, tested the motion, and published the lens.',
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

function CanvaPlayer({ title, url }: { title: string; url: string }) {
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

  return (
    <>
      <iframe
        ref={iframeRef}
        src={`${url}?embed`}
        title={title}
        loading="eager"
        className="block w-full aspect-video border-0"
        allow="autoplay; fullscreen"
        allowFullScreen
      />

      {!dismissed && (
        <button
          type="button"
          aria-label={`Reveal playback controls for ${title}`}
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

function Demo({
  title,
  url,
  videoSrc,
}: {
  title: string;
  url: string;
  videoSrc?: string;
}) {
  return (
    <section>
      <h2 className={`${sectionTitle} mb-5`}>{title}</h2>

      <div className="relative overflow-hidden rounded-2xl shadow-lg bg-white/30 dark:bg-white/5">
        {videoSrc ? (
          <video
            src={videoSrc}
            aria-label={title}
            autoPlay
            loop
            muted
            playsInline
            controls
            preload="metadata"
            className="block w-full aspect-video object-contain bg-black"
          />
        ) : (
          <CanvaPlayer title={title} url={url} />
        )}
      </div>
    </section>
  );
}

function ZoomableImage({
  src,
  alt,
  caption = alt,
  uniform = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  uniform?: boolean;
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
                uniform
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

export function ProjectSnapLens() {
  return (
    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">
      <div className="max-w-6xl mx-auto">

        <Link to="/#work" className={`${backButton} mb-8`}>
          <ArrowLeft size={18} aria-hidden="true" />
          Back to My Work
        </Link>

        <header className="mb-8">

          <h1 className={`text-5xl md:text-6xl font-bold tracking-tight mb-4 ${gradientText}`}>
            Body Tracking Snap Lens
          </h1>

          <p className={`${paragraph} max-w-4xl mb-6`}>
            An interactive augmented reality lens that brings a 3D character
            to life through real-time body tracking and natural movement.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {['Augmented Reality', 'Body Tracking', '3D Modeling', 'Interactive Media'].map(tag => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-rose-400/15 text-rose-600 dark:text-rose-300 text-sm"
              >
                {tag}
              </span>
            ))}

            <a
              href={lensUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={pinkButton}
            >
              <ExternalLink size={17} aria-hidden="true" />
              Try the Lens
            </a>
          </div>
        </header>

        <div className="mb-8">
          <Demo
            title="Snapchat Filter Demo"
            url={filterDemo}
            videoSrc={filterVideo}
          />
        </div>

        <dl className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-y ${divider} mb-12`}>
          <div>
            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              My Role
            </dt>
            <dd className="font-medium">AR Designer & Developer</dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Timeline
            </dt>
            <dd className="font-medium">May 23 (1 day)</dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Deliverable
            </dt>
            <dd className="font-medium">Published Snapchat lens</dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-1">
              Tools
            </dt>
            <dd>
              <ProjectTools tools={['Blender', 'Mixamo', 'Lens Studio']} />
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
                I wanted to explore what happens when a filter goes beyond
                face tracking. Full-body movement offered a way to make a
                character feel more personal and playful, without requiring
                users to learn a new set of controls.
              </p>
            </div>

            <div>
              <h2 className={`text-2xl md:text-3xl font-bold tracking-tight mb-3 ${gradientText}`}>
                The Experience
              </h2>

              <p className={paragraph}>
                Using Lens Studio's body tracking template, I connected a
                rigged 3D frog character to the user's tracked joints.
                The character mirrors the user's movements in real time,
                turning their body into the controller.
              </p>
            </div>
          </section>

          <section>
            <h2 className={`${sectionTitle} mb-5`}>
              Lens Mockup
            </h2>

            <ZoomableImage
              src={mockupImage}
              alt="Mockup showing the Frog Girl Snapchat lens on a phone as it tracks a person in a living room."
              caption="Frog Girl lens mockup"
            />
          </section>

          <section>
            <h2 className={`${sectionTitle} mb-3`}>
              Lens Experience Walkthrough
            </h2>

            <p className={`${paragraph} max-w-3xl mb-6`}>
              A high-fidelity concept showing the experience from opening Snapchat
              and stepping into the frame to controlling the character and sharing
              a creation.
            </p>

            <ZoomableImage
              src={walkthroughImage}
              alt="Five-screen concept walkthrough: opening Snapchat, stepping into the camera frame, controlling the frog avatar with body movement, capturing and sharing a Snap, and exploring the lens profile."
              caption="Lens experience walkthrough (concept)"
            />
          </section>

          <section className={`border-t ${divider} pt-10`}>
            <h2 className={`${sectionTitle} mb-5`}>
              Design & Development Process
            </h2>

            <div className="flex flex-col md:flex-row items-stretch gap-4">
              {steps.map((step, index) => (
                <div key={step.title} className="contents">

                  <div className="flex-1 rounded-2xl p-6 bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10">
                    <h3 className="text-xl font-semibold mb-2">
                      {step.title}
                    </h3>

                    <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="flex items-center justify-center text-rose-500">
                      <ArrowRight
                        size={24}
                        className="rotate-90 md:rotate-0"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className={`${sectionTitle} mb-3`}>
              Blender Process
            </h2>

            <p className={`${paragraph} max-w-3xl mb-6`}>
              I modeled and textured the character in Blender before preparing
              the rig for body tracking. The screenshots show the character's
              mesh, textures and final appearance.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 items-start">
              {blenderImages.map(image => (
                <ZoomableImage
                  key={image.src}
                  {...image}
                  uniform
                />
              ))}
            </div>
          </section>

          <Demo
            title="Snapchat Studio Demo"
            url={studioDemo}
            videoSrc={studioVideo}
          />

          <section className={`border-t ${divider} pt-10`}>
            <h2 className={`${sectionTitle} mb-5`}>
              Outcome
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
              <div className="rounded-2xl bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 p-7 text-center">
                <p className={`text-4xl md:text-5xl font-bold ${gradientText} mb-2`}>
                  7,000+
                </p>

                <p className="text-gray-600 dark:text-gray-300">
                  Views in the first 3 days
                </p>
              </div>

              <div className="rounded-2xl bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 p-7 text-center">
                <p className={`text-4xl md:text-5xl font-bold ${gradientText} mb-2`}>
                  1 day
                </p>

                <p className="text-gray-600 dark:text-gray-300">
                  From concept to published lens
                </p>
              </div>
            </div>

            <p className={paragraph}>
              This fast experiment demonstrated how a simple 3D character
              and real-time motion can make an AR filter feel interactive.
              The lens reached over 7,000 views within three days of publishing.
            </p>
          </section>

          <section className={`border-t ${divider} pt-10`}>
            <h2 className={`${sectionTitle} mb-3`}>
              Reflection
            </h2>

            <p className={`${paragraph} max-w-4xl`}>
              I learned how to work through the full AR pipeline, from
              modeling and texturing to rigging, tracking and publishing.
              I'd love to explore more character variations and
              gesture-triggered animations in a future version.
            </p>
          </section>
        </div>

        <div className={`mt-12 pt-8 border-t ${divider}`}>
          <ProjectNavigation />
        </div>

      </div>
    </main>
  );
}

export default ProjectSnapLens;