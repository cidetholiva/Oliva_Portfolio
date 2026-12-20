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
  { label: 'Approved design 1', src: asset('5c5b589d-757d-440e-9c3a-caaae90df5fe_rw_600.jpg', 'e87a057e22adcb4524afb0a7165bf7e3') },
  { label: 'Approved design 2', src: asset('f8efd240-cabe-4af6-aa40-3965fe0605fb_rw_600.jpg', 'd4fb88ff4adf97494c173c92a361a433') },
  { label: 'Approved design 3', src: asset('e2a0d6b3-b319-4f9c-aa06-6904556a52a8_rw_600.jpg', 'db352415c61d50100c5acca793558497') },
  { label: 'Approved design 4', src: asset('b4abe637-f94c-4b7d-86b7-1da9e9ae948f_rw_600.jpg', '1ad758ee74b21d3ba9840c6e6c860b2b') },
  { label: 'Approved design 5', src: asset('e2fe4720-0355-4a91-938b-a13a88c75765_rw_600.jpg', 'd4c06a1dcaadc05d912c2c1235e33461') },
  { label: 'Approved design 6', src: asset('c417ea02-b2c0-457e-a50f-322365a48d72_rw_600.jpg', 'a7169cd7e9c52065e8079a636c1176f6') },
];

// Approximate colors drawn from the supplied artwork.
const palette = [
  '#151A1A',
  '#465047',
  '#899786',
  '#74584A',
  '#AE895D',
  '#D2C2A7',
  '#F5F3ED',
];

// The client supplied the typography. Original font family names
// have not been confirmed, so the typefaces are described by style.
const typefaces = [
  { role: 'Exhibition title', name: 'Italic serif', usage: 'The prominent Bodies of Work exhibition title.' },
  { role: 'Gallery branding', name: 'Letter-spaced serif', usage: 'The gallery name and supporting headings.' },
  { role: 'Event details', name: 'Light sans-serif', usage: 'Dates, times, location and reception information.' },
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
    <div className="rounded-lg p-7 bg-[#D2C2A7] text-[#151A1A]">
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

function CampaignInfo() {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-y ${divider}`}>
      <div>
        <p className={`${muted} mb-1`}>My Role</p>
        <p className="font-medium">Graphic Designer</p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Date</p>
        <p className="font-medium">August 2026</p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Deliverables</p>
        <p className="font-medium">
          Digital signage, Instagram & Facebook graphics
        </p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Tools</p>
        <ProjectTools tools={['Adobe Illustrator', 'Adobe Photoshop']} />
      </div>
    </div>
  );
}

export function PrincipleGalleryPage() {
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
          <p className={`${muted} mb-3`}>Graphic Design · August 2026</p>
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-4">
            Principle Gallery
          </h1>
          <p className={`${paragraph} max-w-3xl`}>
            Exhibition marketing and promotional graphics for Principle Gallery's
            Bodies of Work exhibition.
          </p>
        </header>

        <section className="space-y-9">
          <div>
            <h2 className={`${sectionTitle} mb-3`}>Bodies of Work Exhibition</h2>
            <p className={`${paragraph} max-w-3xl`}>
              Principle Gallery asked me to create promotional materials for its
              Bodies of Work exhibition and a live figure painting demonstration
              featuring Gavin Glakas. I developed a series of designs that
              highlighted the artwork while maintaining the gallery's established
              typography and branding.
            </p>
          </div>

          <CampaignInfo />

          <section>
            <h3 className="text-2xl font-semibold mb-3">Approved designs</h3>
            <p className={`${paragraph} max-w-3xl mb-5`}>
              I presented six initial design options to the client. They liked
              all six, so I delivered the full series, adapting the designs for
              Instagram and Facebook.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
              {designs.map(artwork => (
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

          <section className={`border-t ${divider} pt-10 md:pt-14 grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-12 items-start`}>
            <div>
              <h3 className="text-2xl font-semibold mb-3">Design approach</h3>
              <p className={paragraph}>
                I kept the artwork as the focal point and used the gallery's
                provided typography and branding to create a minimal, cohesive
                layout. Subtle dark gradients and a clear text hierarchy helped
                the exhibition title and event details remain readable without
                competing with the paintings.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-3">Adapting the designs</h3>
              <p className={paragraph}>
                I carried the same visual approach across the exhibition
                announcements and the live figure painting demonstration.
                After the client approved every design, I prepared the full
                collection for digital use, resizing the graphics for Instagram
                and Facebook while keeping the artwork and event information
                central to each layout.
              </p>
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