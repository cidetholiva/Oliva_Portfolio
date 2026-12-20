import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { ProjectTools } from '../components/ProjectTools';
import { ProjectNavigation } from '../components/ProjectNavigation';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const cdn =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/';

const asset = (file: string, hash: string) =>
  `${cdn}${file}?h=${hash}`;

type Artwork = {
  label: string;
  src: string;
};

const mentorshipDesigns: Artwork[] = [
  { label: 'Mentorship Week overview', src: asset('97c7037b-7010-40b4-acb5-1322636fe3a2_rw_600.png', 'a2719042c994642b055568076d1ed174') },
  { label: 'Mentorship Speed Dating', src: asset('e9ba1d6a-edd4-43cc-96ae-47454d3a9a36_rw_600.png', '9db59bd0ecb5a6ecd43f6bcae63ef087') },
  { label: 'Matcha & Meet', src: asset('6947b4bb-802f-4638-a09e-787a0c92866a_rw_600.png', '537c100611866ef49af32961ad50856c') },
];

const paintAndSip: Artwork[] = [
  { label: 'Paint & Sip — red design', src: asset('8bb8fd3c-445d-41b9-b913-b944e2946336_rw_600.png', '132206b47ecbb685e1f4fee949444fd6') },
  { label: 'Paint & Sip — light design', src: asset('384616c6-23bf-43ca-b6ce-62a3cf336e2d_rw_600.png', '0468e06e8f67bf0dc5c9e338e488c467') },
];

const eventDesigns: Artwork[] = [
  { label: 'ColorStack fundraiser', src: asset('c5b29d3d-a701-4292-adc1-6fa2f23e00c2_rw_600.png', '976edb3650a681a1e603dd88f47f3f6c') },
  { label: 'Roblox workshop', src: asset('6503a425-c235-46d4-8a30-7f5485e7a43e_rw_600.png', '77c52a86afac624d3a298560203fe751') },
  { label: 'Roblox workshop prizes', src: asset('7e3023b2-159c-496e-80f0-8b47f16e397f_rw_600.png', '9da5a878fbaeb56abed6ef4ddaa96e1e') },
];

const instagramFeed: Artwork = {
  label: 'Instagram feed',
  src: asset('f960625f-55f0-4068-b8af-9e758b07f204_rw_600.png', 'cb5ed2b1c6dfa7055096495160321339'),
};

const instagramAnimation: Artwork = {
  label: 'Animated Instagram feed',
  src: asset('679bc930-d524-45c2-af02-7d6d7b54481b_rw_1200.gif', '289e5baf27e4b600635dd3f1f125f531'),
};

// Representative colors sampled from the artwork, not official brand specifications.
const palette = [
  '#DD0C0C',
  '#FD0402',
  '#F0EBE5',
  '#E5C36B',
  '#1C1A19',
  '#214214',
  '#ACB26B',
];

// Describe the visible type styles rather than guessing specific Canva font names.
const typefaces = [
  { role: 'Display typography', name: 'Bold & condensed sans-serif', usage: 'Large event titles and high-impact announcements.' },
  { role: 'Expressive accents', name: 'Handwritten & script lettering', usage: 'Mentorship, social programming and conversational details.' },
  { role: 'Supporting information', name: 'Sans-serif & serif', usage: 'Clear event details, with type treatments adapted to each concept.' },
];

const sectionTitle =
  'text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white';

const paragraph =
  'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const muted = 'text-sm text-gray-500 dark:text-gray-400';
const divider = 'border-gray-900/10 dark:border-white/10';

function ArtworkCard({
  artwork,
  frame = 'portrait',
}: {
  artwork: Artwork;
  frame?: 'square' | 'portrait' | 'natural';
}) {
  return (
    <figure className="min-w-0 w-full">
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label={`Enlarge ${artwork.label}`}
            className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-transparent text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 ${
              frame === 'natural'
                ? ''
                : frame === 'square'
                  ? 'aspect-square'
                  : 'aspect-[4/5]'
            }`}
            style={{
              borderRadius: '12px',
              overflow: 'hidden',
            }}
          >
            <ImageWithFallback
              src={artwork.src}
              alt={artwork.label}
              loading="lazy"
              decoding="async"
              className={
                frame === 'natural'
                  ? 'block w-full h-auto object-contain bg-transparent rounded-xl'
                  : 'absolute inset-0 block w-full h-full object-contain rounded-xl'
              }
              style={{ borderRadius: '12px' }}
            />

            <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-black/80 px-3 py-3 text-sm font-medium text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity duration-200">
              {artwork.label}
            </span>
          </button>
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-sm" />

          <Dialog.Content className="fixed left-1/2 top-1/2 z-[201] w-[94vw] max-w-[1400px] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-neutral-950 text-white shadow-2xl outline-none">
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <Dialog.Title className="text-sm sm:text-base font-medium">
                {artwork.label}
              </Dialog.Title>

              <Dialog.Description className="sr-only">
                Enlarged artwork. Press Escape or the close
                button to return.
              </Dialog.Description>

              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close artwork viewer"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <X size={24} aria-hidden="true" />
                </button>
              </Dialog.Close>
            </div>

            <div className="flex h-[76dvh] items-center justify-center overflow-hidden px-2 pb-3 sm:px-4 sm:pb-4">
              <ImageWithFallback
                src={artwork.src}
                alt={artwork.label}
                loading="eager"
                decoding="async"
                className="h-full w-full object-contain rounded-xl"
              />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </figure>
  );
}

function Palette() {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 gap-x-3 gap-y-4">
      {palette.map(color => (
        <div key={color} className="min-w-0">
          <div
            className="h-11 sm:h-14 rounded-md border border-black/10 dark:border-white/15"
            style={{ backgroundColor: color }}
          />

          <p className="mt-1.5 text-[10px] sm:text-xs text-gray-600 dark:text-gray-400 font-mono">
            {color}
          </p>
        </div>
      ))}
    </div>
  );
}

function TypographyCard() {
  return (
    <div className="rounded-lg p-7 bg-[#F0EBE5] text-[#1C1A19]">
      <h4 className="text-base font-semibold mb-4">Typography</h4>
      <dl className="divide-y divide-black/15">
        {typefaces.map(font => (
          <div key={font.role} className="py-4 first:pt-0 last:pb-0">
            <dt className="text-xs font-semibold uppercase tracking-wide">
              {font.role}
            </dt>
            <dd className="mt-1 text-xl md:text-2xl font-semibold leading-tight">
              {font.name}
            </dd>
            <dd className="mt-1 text-sm opacity-80">{font.usage}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* Load the 16 MB GIF only while its section is in view. */
function AnimatedInstagram() {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.12 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className="w-full aspect-video flex items-center justify-center">
      {visible && (!reducedMotion || play) ? (
        <ArtworkCard artwork={instagramAnimation} frame="natural" />
      ) : reducedMotion && !play ? (
        <button
          type="button"
          onClick={() => setPlay(true)}
          className="rounded-full px-5 py-3 text-sm font-semibold border border-gray-900/15 dark:border-white/20 hover:text-rose-500"
        >
          Play Instagram animation
        </button>
      ) : null}
    </div>
  );
}

function CampaignInfo() {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-y ${divider}`}>
      <div>
        <p className={`${muted} mb-1`}>My Role</p>
        <p className="font-medium">Marketing Chair Lead</p>
      </div>

      <div>
        <p className={`${muted} mb-1`}>Date</p>
        <p className="font-medium">September 2026 – Present</p>
      </div>

      <div>
        <p className={`${muted} mb-1`}>Deliverables</p>
        <p className="font-medium">
          Social media graphics & event promotions
        </p>
      </div>

      <div>
        <p className={`${muted} mb-1`}>Tools</p>
        <ProjectTools tools={['Canva']} />
      </div>
    </div>
  );
}

export function ColorStackPage() {
  return (
    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-rose-500 mb-8"
        >
          <ArrowLeft size={17} />
          Back to My Work
        </Link>

        <header className="mb-12">
          <p className={`${muted} mb-3`}>
            Graphic Design & Marketing · September 2026 – Present
          </p>
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-4">
            ColorStack
          </h1>
          <p className={`${paragraph} max-w-3xl`}>
            Leading marketing and creating social media designs for ColorStack
            at the University of Maryland, promoting events, mentorship,
            workshops and community outreach.
          </p>
        </header>

        <section className="space-y-9">
          <div>
            <h2 className={`${sectionTitle} mb-3`}>
              Social media & event marketing
            </h2>
            <p className={`${paragraph} max-w-3xl`}>
              As Marketing Chair Lead, I create promotional graphics for
              ColorStack's Instagram, developing a distinct visual direction
              for each event while keeping key information easy to find.
            </p>
          </div>

          <CampaignInfo />

          {/* MENTORSHIP WEEK */}

          <section>
            <h3 className="text-2xl font-semibold mb-3">Mentorship Week</h3>
            <p className={`${paragraph} max-w-3xl mb-5`}>
              I designed graphics promoting a week of mentorship events,
              including Speed Dating, Paint & Sip, and Matcha & Meet.
              Playful illustrations, paper textures and expressive lettering
              gave each activity its own visual identity.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
              {mentorshipDesigns.map(artwork => (
                <ArtworkCard key={artwork.src} artwork={artwork} frame="portrait" />
              ))}
            </div>

            <h4 className="text-lg font-semibold mt-7 mb-3">Paint & Sip design explorations</h4>

            <div className="grid grid-cols-2 gap-4 md:gap-5 md:max-w-[66.1%] mx-auto">
              {paintAndSip.map(artwork => (
                <ArtworkCard key={artwork.src} artwork={artwork} frame="portrait" />
              ))}
            </div>
          </section>

          {/* FUNDRAISER & WORKSHOP */}

          <section className={`border-t ${divider} pt-10 md:pt-14`}>
            <h3 className="text-2xl font-semibold mb-3">
              Fundraising & workshops
            </h3>
            <p className={`${paragraph} max-w-3xl mb-5`}>
              I used bold collage-style graphics for the fundraiser and
              a darker, game-inspired visual direction for the Roblox
              workshop, highlighting the event details and prizes.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
              {eventDesigns.map(artwork => (
                <ArtworkCard key={artwork.src} artwork={artwork} frame="portrait" />
              ))}
            </div>
          </section>

          {/* VISUAL IDENTITY */}

          <section className={`border-t ${divider} pt-10 md:pt-14`}>
            <h3 className="text-2xl font-semibold mb-5">Visual identity</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TypographyCard />
              <div>
                <h4 className="text-base font-semibold mb-3">Color palette</h4>
                <Palette />
              </div>
            </div>
          </section>

          {/* DESIGN APPROACH */}

          <section className={`border-t ${divider} pt-10 md:pt-14`}>
            <h3 className="text-2xl font-semibold mb-3">Design approach</h3>
            <p className={`${paragraph} max-w-3xl`}>
              I adapted the colors, type and imagery to each event's theme,
              balancing creative freedom with recognizable ColorStack branding.
              Clear layouts and strong visual hierarchy make dates, locations
              and calls to action easy to read on mobile.
            </p>
          </section>

          {/* INSTAGRAM */}

          <section className={`border-t ${divider} pt-10 md:pt-14`}>
            <h3 className="text-2xl font-semibold mb-5">
              Social media in context
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-6 md:gap-8 items-center">
              <div className="w-full max-w-[320px] mx-auto">
                <ArtworkCard artwork={instagramFeed} frame="natural" />
              </div>
              <AnimatedInstagram />
            </div>
          </section>
        </section>

        <div className={`mt-16 pt-8 border-t ${divider}`}>
          <ProjectNavigation />
        </div>
      </div>
    </main>
  );
}