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

const previousDesigns: Artwork[] = [
  { label: 'Previous event poster (not my work)', src: asset('fd5e1e63-00f8-453f-97e1-ca85dcf52c26_rw_600.jpeg', '5ecd0b0a07d6122552186ee5fd7b335c') },
  { label: 'Previous promotional graphic (not my work)', src: asset('e9501f90-26b9-4bb4-b1c6-fc1617f6534e_rw_600.jpeg', '009d675a06692e0db62a908b2363ac2c') },
];

const drafts: Artwork[] = [
  { label: 'Comic panels and diagonal typography', src: asset('a71c52a0-96e2-4652-9b12-c25026086487_rw_600.jpg', 'c737ff11a0512eefe3ff7a8e62e6221e') },
  { label: 'Purple mascot-centered composition', src: asset('60cfdbc7-8685-4739-a969-bea5a66679ac_rw_600.jpg', '4197543d44e11c7bc3c41caefddea4e7') },
  { label: 'Orange action-line composition', src: asset('ab3e65d4-e6c4-48d8-ba70-ab489a3d9ee4_rw_600.jpg', '74c440bfb0b9c15bfdbc94801f9e7c16') },
];

const finalDesigns: Artwork[] = [
  { label: 'Approved comic-panel design', src: asset('a10ce687-7394-401c-8747-61ea8e57e534_rw_600.jpg', '2759a9bd8f135df2ae866a0763e625aa') },
  { label: 'Approved poster with event details', src: asset('7886acf2-54e1-41ba-917c-a3e51ade09b9_rw_600.jpg', 'd7f1a03dbbcf2c735b6915d9af1c43a9') },
];

// Representative colors sampled from the supplied artwork.
const palette = [
  '#5E17ED',
  '#552299',
  '#D079FE',
  '#FFDE59',
  '#FFA300',
  '#FF0026',
  '#181818',
  '#FFFFFF',
];

// Visible type styles; exact font family names are not confirmed.
const typefaces = [
  { role: 'Event title and date', name: 'Bold condensed display sans-serif', usage: 'Oversized, outlined uppercase lettering captures the energy of comic-book titles.' },
  { role: 'Activity labels', name: 'Condensed display sans-serif', usage: 'Compact, bold lettering fits into the individual comic panels.' },
  { role: 'Event information', name: 'Sans-serif', usage: 'Clear supporting text keeps the venue and event details readable.' },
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
    <div className="rounded-lg p-7 bg-[#5E17ED] text-white">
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
      </div>
      <div>
        <p className={`${muted} mb-1`}>Date</p>
        <p className="font-medium">September 2026</p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Deliverables</p>
        <p className="font-medium">
          Print posters, digital signage & social media assets
        </p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Tools</p>
        <ProjectTools tools={['Adobe Illustrator']} />
      </div>
    </div>
  );
}

export function RisuConPage() {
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
          <p className={`${muted} mb-3`}>Graphic Design · September 2026</p>
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-4">
            RisuCon
          </h1>
          <p className={`${paragraph} max-w-3xl`}>
            A comic-inspired redesign of promotional materials for
            RisuCon, an anime and cosplay convention.
          </p>
        </header>

        <section className="space-y-9">
          <div>
            <h2 className={`${sectionTitle} mb-3`}>Convention campaign redesign</h2>
            <p className={`${paragraph} max-w-3xl`}>
              I was tasked with refreshing RisuCon's existing promotional
              designs to highlight the event date, cosplay activities,
              photo garden and what attendees could expect at the convention.
              I wanted the new campaign to capture the energy of an anime
              convention while keeping the existing mascot and brand
              recognizable.
            </p>
          </div>

          <CampaignInfo />

          <section>
            <h3 className="text-2xl font-semibold mb-2">Previous designs</h3>
            <p className={`${muted} mb-5`}>
              Existing RisuCon promotional materials (not my work).
            </p>
            <div className="grid grid-cols-2 gap-4 md:gap-5 max-w-[760px] mx-auto">
              {previousDesigns.map(artwork => (
                <ArtworkCard key={artwork.src} artwork={artwork} frame="portrait" />
              ))}
            </div>
          </section>

          <section className={`border-t ${divider} pt-10 md:pt-14`}>
            <h3 className="text-2xl font-semibold mb-3">Design explorations</h3>
            <p className={`${paragraph} max-w-3xl mb-5`}>
              I explored three directions, experimenting with comic panels,
              halftone patterns, exaggerated typography and radial action
              lines. Each concept used the existing mascot as a focal point
              while exploring different ways to organize the event details.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
              {drafts.map(artwork => (
                <ArtworkCard key={artwork.src} artwork={artwork} frame="portrait" />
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
            <h3 className="text-2xl font-semibold mb-3">Final designs</h3>
            <p className={`${paragraph} max-w-3xl mb-5`}>
              The client selected two versions of the comic-panel design.
              The layout uses individual panels to showcase the activities,
              with a central event title and a prominent date.
            </p>
            <div className="grid grid-cols-2 gap-4 md:gap-5 max-w-[900px] mx-auto">
              {finalDesigns.map(artwork => (
                <ArtworkCard key={artwork.src} artwork={artwork} frame="portrait" />
              ))}
            </div>
          </section>

          <section className={`border-t ${divider} pt-10 md:pt-14`}>
            <h3 className="text-2xl font-semibold mb-3">Design approach</h3>
            <p className={`${paragraph} max-w-3xl`}>
              Inspired by manga and comic-book layouts, I used thick panel
              borders, halftone textures, starbursts and action lines to
              bring movement to the campaign. The bright purple and yellow
              palette builds on RisuCon's existing visual identity, while
              black-and-white photographs keep the individual activities
              distinct. Bold lettering and the date's starburst treatment
              create a clear hierarchy without losing the playful energy
              of the convention.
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
export default RisuConPage;