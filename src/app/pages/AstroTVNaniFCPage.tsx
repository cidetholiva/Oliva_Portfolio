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

const designs: Artwork[] = [
  { label: 'Welcome back — stadium portrait', src: asset('46d1be7a-19ec-495f-badf-8b0ed41f5efd_rw_600.png', 'd3ced415956a7c4627042d5eddc5e0a0') },
  { label: 'Red typographic composition', src: asset('75e79005-f22b-4ef7-8fb5-477bb8171b8f_rw_600.png', 'db2b0c47b55db9b875a08c84e57cb306') },
  { label: 'Stadium action composition', src: asset('962d2a60-d523-4d4d-96a1-afa23f766d09_rw_600.png', 'b3d2ffd4cfeb7235d4af1816c16480b2') },
  { label: 'Spotlight action composition', src: asset('93d3efe1-e3ba-4149-b1e4-553031daade2_rw_600.png', '21820635ce65d0a95216d8d6f7917e4e') },
];
// Representative colors sampled from the supplied designs.
const palette = [
  '#121A1D',
  '#3B4439',
  '#777F41',
  '#526961',
  '#FF2423',
  '#D3D5CC',
  '#FFFFFF',
];

// Visible type styles; exact font family names are not confirmed.
const typefaces = [
  { role: 'Player announcement', name: 'Display serif', usage: 'An elegant uppercase treatment creates an editorial sports-poster feel.' },
  { role: 'Action-led graphics', name: 'Condensed display sans-serif', usage: 'Tall, bold lettering emphasizes the player’s name and the energy of the design.' },
  { role: 'Supporting text', name: 'Clean sans-serif', usage: 'Small uppercase lettering adds context without competing with the main image.' },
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
    <div className="rounded-lg p-7 bg-[#121A1D] text-white">
      <h4 className="text-base font-semibold mb-4">Typography</h4>
      <dl className="divide-y divide-white/20">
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

function CampaignInfo() {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-y ${divider}`}>
      <div>
        <p className={`${muted} mb-1`}>My Role</p>
        <p className="font-medium">Graphic Designer</p>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Paid commission</p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Date</p>
        <p className="font-medium">2025</p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Deliverables</p>
        <p className="font-medium">
          Instagram announcement graphics & flyers
        </p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Tools</p>
        <ProjectTools tools={['Adobe Photoshop']} />
      </div>
    </div>
  );
}

export function AstroTVNaniFCPage() {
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
          <p className={`${muted} mb-3`}>Graphic Design · 2025</p>
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-4">
            AstroTV &amp; Nani FC
          </h1>
          <p className={`${paragraph} max-w-3xl`}>
            Commissioned sports graphics for a planned player announcement
            featuring former Portuguese footballer Ricardo Carvalho.
          </p>
        </header>

        <section className="space-y-9">
          <div>
            <h2 className={`${sectionTitle} mb-3`}>Ricardo Carvalho — Player Announcement</h2>
            <p className={`${paragraph} max-w-3xl`}>
              Through my previous commission work, I was approached by
              YouTube creator AstroTV to design Instagram posts and flyers
              announcing Ricardo Carvalho's planned return to play for
              Nani FC. I explored four distinct visual directions that
              put the player at the center of the announcement.
            </p>
          </div>

          <CampaignInfo />

          <section>
            <h3 className="text-2xl font-semibold mb-5">Announcement designs</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 items-center">
              {designs.map(artwork => (
                <ArtworkCard key={artwork.src} artwork={artwork} frame="natural" />
              ))}
            </div>
          </section>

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

          <section className={`border-t ${divider} pt-10 md:pt-14`}>
            <h3 className="text-2xl font-semibold mb-3">Design approach</h3>
            <p className={`${paragraph} max-w-3xl`}>
              I experimented with stadium backgrounds, player portraits,
              action photography and contrasting typography. Some concepts
              took a more cinematic approach with muted greens, dark
              backgrounds and dramatic lighting, while another used
              repeated red lettering and texture for a more energetic,
              graphic-driven composition.
            </p>
          </section>

          <section className={`border-t ${divider} pt-10 md:pt-14`}>
            <h3 className="text-2xl font-semibold mb-3">Change in rollout</h3>
            <p className={`${paragraph} max-w-3xl`}>
              The client ultimately decided to reveal the announcement in
              person rather than publish the graphics on Instagram.
              These designs represent the visual directions developed
              for the original commissioned announcement.
            </p>
          </section>
        </section>

        <div className={`mt-16 pt-8 border-t ${divider}`}>
          <ProjectNavigation />
        </div>
      </div>
    </main>
  );
}

// Support both direct React.lazy imports and named imports.
export default AstroTVNaniFCPage;