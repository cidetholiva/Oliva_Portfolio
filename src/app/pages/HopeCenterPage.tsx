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
  { label: 'Social media design 1', src: asset('4cf1291c-51c4-4e1b-ba5b-f072adacd91f_rw_600.png', 'a538ec63dcca03162eedab56a59f6a22') },
  { label: 'Social media design 2', src: asset('c95cbb13-4854-4741-a9d3-6077b3f6ddb1_rw_600.png', '49da1be91c25e1a3003f9aa3e5bd0518') },
  { label: 'Social media design 3', src: asset('aebce2d6-178f-4afb-b3b0-3571e0b93a63_rw_600.png', 'b80aae0b325d5d8264beb9961e91ecc4') },
  { label: 'Social media design 4', src: asset('e3dc7621-8b4c-4fab-abc0-c7fedb4d0305_rw_600.png', 'c4ecf8203b31edb5f31ebe94af107484') },
  { label: 'Social media design 5', src: asset('69c319f7-f1de-4d73-b7e8-61c3f24342b0_rw_600.png', 'f675f1a85c773fbf6132dff3ea0037e6') },
];

// Approximate colors drawn from the supplied campaign artwork.
const palette = [
  '#FA6A36',
  '#D9ED56',
  '#8C084F',
  '#F6B0CE',
  '#F3D5AD',
  '#7296A7',
  '#151515',
  '#F7F6F2',
];

const typefaces = [
  { role: 'Headline typography', name: 'Bold & condensed sans-serif', usage: 'Large event titles and attention-grabbing social graphics.' },
  { role: 'Display typography', name: 'Display serif & handwritten script', usage: 'Expressive lettering for Hope Sunday Live and Huddle Week.' },
  { role: 'Information typography', name: 'Clean sans-serif', usage: 'Service details, times and calls to action.' },
];

const sectionTitle =
  'text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white';

const paragraph =
  'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const muted = 'text-sm text-gray-500 dark:text-gray-400';
const divider = 'border-gray-900/10 dark:border-white/10';

function ArtworkCard({
  artwork,
  frame = 'square',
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
    <div className="rounded-lg p-7 bg-[#F3D5AD] text-[#361A1D]">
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
        <p className="font-medium">Social Media Lead</p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Date</p>
        <p className="font-medium">2023</p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Deliverables</p>
        <p className="font-medium">
          Posters, flyers, social media graphics & photography
        </p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Tools</p>
        <ProjectTools tools={['Canva', 'Procreate']} />
      </div>
    </div>
  );
}

export function HopeCenterPage() {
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
          <p className={`${muted} mb-3`}>Social Media Lead · 2023</p>
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-4">
            Hope Center
          </h1>
          <p className={`${paragraph} max-w-3xl`}>
            Social media management, photography and promotional design
            for Hope Center.
          </p>
        </header>

        <section className="space-y-9">
          <div>
            <h2 className={`${sectionTitle} mb-3`}>Social media & event campaigns</h2>
            <p className={`${paragraph} max-w-3xl`}>
              As social media lead, I managed Hope Center's social media presence,
              oversaw content strategy and delegated tasks. I designed posters,
              flyers and Instagram graphics for Huddle Week and Hope Sunday Live,
              and captured and edited most of the photographs used in the designs.
            </p>
          </div>

          <CampaignInfo />

          <section>
            <h3 className="text-2xl font-semibold mb-5">Final designs</h3>
            <div className="grid grid-cols-4 md:grid-cols-6 gap-4 md:gap-5">
              {designs.map((artwork, index) => (
                <div
                  key={artwork.src}
                  className={`min-w-0 col-span-2 ${index === 3
                    ? 'md:col-start-2'
                    : index === 4
                      ? 'col-start-2 md:col-start-4'
                      : ''}`}
                >
                  <ArtworkCard artwork={artwork} />
                </div>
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
                I wanted the graphics to feel modern, energetic and approachable.
                For Huddle Week, I used bold lettering, bright colors and playful
                layouts to highlight community and connection. For Hope Sunday
                Live, I combined worship photography with prominent livestream
                indicators and clear service information.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-3">Photography & content strategy</h3>
              <p className={paragraph}>
                I photographed and edited most of the images featured in the
                designs, then used Canva and Procreate to bring the visuals
                together. I also coordinated content creation and delegated
                tasks as part of managing Hope Center's social media presence.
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