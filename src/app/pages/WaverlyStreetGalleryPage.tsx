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

const drafts: Artwork[] = [
  { label: 'Color-block composition', src: asset('a6b42686-397b-4b32-80b9-b549e2f5cef3_rw_3840.jpg', '14ee5d569cd8671b37e5f95fd95cc8b4') },
  { label: 'Pink abstract composition', src: asset('5fe08ef2-8bfb-47a0-b942-1a70856e3f96_rw_3840.jpg', 'e6e5d074e0ce7f40f62b3e4849ba2bc0') },
  { label: 'Blue full-bleed composition', src: asset('65b0cb95-6665-4b5e-949a-002e7cf77cb2_rw_600.jpg', 'f8edd471d9b3cc43bf60a1fccdea97c2') },
  { label: 'Red and orange composition', src: asset('2805e59f-5e99-4f16-ad2a-10258a8f54fd_rw_600.jpg', 'd94c744ee96d42b7a12f555f332ddcbb') },
];

const selectedDesign: Artwork = {
  label: 'Transcendent Terrains — selected design',
  src: asset('af543d78-c977-449a-9e34-92ea50257fbb_rw_600.jpg', 'ab64e653912ef5c8af9123ac57f1bf74'),
};

// Representative colors drawn from the final artwork.
const palette = [
  '#2D317A',
  '#F85F14',
  '#DB3713',
  '#DC1744',
  '#A295A3',
  '#E4E4E4',
  '#181818',
];

// Visible type styles; exact font family names are not confirmed.
const typefaces = [
  { role: 'Exhibition title', name: 'Condensed display sans-serif', usage: 'Bold uppercase lettering gives the title and subtitle a strong presence.' },
  { role: 'Gallery branding', name: 'Rounded sans-serif', usage: 'A clean, approachable treatment for the gallery name.' },
  { role: 'Event details', name: 'Compact sans-serif', usage: 'A restrained treatment for the artist, dates and gallery information.' },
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
    <div className="rounded-lg p-7 bg-[#E4E4E4] text-[#181818]">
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
        <p className="font-medium">September 2026</p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Deliverables</p>
        <p className="font-medium">
          Digital signage & social media assets
        </p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Tools</p>
        <ProjectTools tools={['Adobe Illustrator']} />
      </div>
    </div>
  );
}

export function WaverlyStreetGalleryPage() {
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
            Waverly Street Gallery
          </h1>
          <p className={`${paragraph} max-w-3xl`}>
            Exhibition marketing and promotional graphics for Sarah Spector's
            Transcendent Terrains exhibition.
          </p>
        </header>

        <section className="space-y-9">
          <div>
            <h2 className={`${sectionTitle} mb-1`}>Transcendent Terrains</h2>
            <p className="text-xl md:text-2xl font-medium mb-3 text-gray-700 dark:text-gray-300">
              Outer Landscapes and Inner Temples
            </p>
            <p className={`${paragraph} max-w-3xl`}>
              Waverly Street Gallery asked me to create promotional designs
              for Sarah Spector's exhibition. My goal was to capture the
              energy of her abstract paintings while keeping the exhibition
              information clear and consistent with the gallery's branding.
            </p>
          </div>

          <CampaignInfo />

          <section>
            <h3 className="text-2xl font-semibold mb-3">Design explorations</h3>
            <p className={`${paragraph} max-w-3xl mb-5`}>
              I developed four compositions, experimenting with artwork
              cropping, color, typography and layout. Some directions used
              the paintings as full-bleed backgrounds, while others paired
              them with more open, neutral space.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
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

          <section className={`border-t ${divider} pt-10 md:pt-14 grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-12 items-center`}>
            <div className="w-full max-w-[480px] mx-auto">
              <ArtworkCard artwork={selectedDesign} frame="portrait" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-3">Final design</h3>
              <p className={paragraph}>
                The client selected the color-block composition, which
                brings together the vivid blues, oranges and reds from the
                artwork. I used overlapping sections of the paintings as
                the focal point, with a neutral background and a clear
                typographic hierarchy to balance their intensity.
              </p>
              <p className={`${paragraph} mt-4`}>
                The selected direction was developed for digital signage
                and social media, keeping the artist's work at the center
                of the exhibition's promotional materials.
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

// Support both direct React.lazy imports and named imports.
export default WaverlyStreetGalleryPage;