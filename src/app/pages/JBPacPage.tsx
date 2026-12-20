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

const finalArtwork: Artwork[] = [
  { label: 'Save Your Soul — final front cover', src: asset('55dfd030-e339-46a6-a995-a8dbe61f4153_rw_600.png', '2b59549594de59c9af952650f71c47c2') },
  { label: 'Save Your Soul — final back cover', src: asset('2a1be22f-3585-4153-bb57-e3237c5e616c_rw_600.png', '592b3a7b3c69b313cc5b594f6984ee96') },
];

const drafts: Artwork[] = [
  { label: 'Glowing silhouette and title', src: asset('37cc519e-cdf1-4d1e-9ef6-7e1f7b5af647_rw_600.png', '17046318149d5dbe9a320ebc1e5f6c27') },
  { label: 'Textured silhouette and tracklist', src: asset('6c9868bf-a677-49da-af4f-109742a49e88_rw_600.png', 'b2230c54f62971c9b44a3d524c071d4f') },
  { label: 'Floating figure and halo', src: asset('035667d7-889a-4289-863b-a696d417030b_rw_600.png', 'bb953dd9dab405cb30183f14995a2c34') },
  { label: 'Dark blue tracklist exploration', src: asset('64d71b91-0f99-4236-b28f-b39ab469c275_rw_600.png', 'e7932d5931215264855b590170d25a96') },
  { label: 'Reaching toward the light', src: asset('0079c2c2-83bd-4179-8af3-a66e3daa08e4_rw_600.png', 'ad77782d882888b0adaca2423aa076e0') },
];

const digitalPresentation: Artwork = {
  label: 'Save Your Soul EP on Apple Music',
  src: asset('b96b4430-f272-47b2-ab6d-c348c5977a97_rw_600.png', 'f1359d87600cd38c7db1ca9571b7b68c'),
};

const vinylPresentation: Artwork = {
  label: 'Vinyl artwork presentation',
  src: asset('d23f11f1-5d91-40dc-8afa-bbc2be842631_rw_600.png', 'a4612a1ab6f96e0c2604074481849dd6'),
};

const sleevePresentation: Artwork = {
  label: 'Album cover in a record sleeve',
  src: asset('32f20900-cd1e-4ba1-b4c5-5d0fd95dac84_rw_600.jpeg', 'e3253fe4f0f7d240687dd666f46dc280'),
};

// Representative colors sampled from the supplied final artwork.
const palette = [
  '#080809',
  '#0D1E73',
  '#004C82',
  '#0376B5',
  '#27BAD6',
  '#A0D2F4',
  '#F5F6FA',
];

// Visible type styles, rather than unconfirmed font family names.
const typefaces = [
  { role: 'EP title', name: 'Wide display sans-serif', usage: 'Bold, uppercase lettering gives the title a strong presence against the blue atmosphere.' },
  { role: 'Tracklist', name: 'Monospaced-style lettering', usage: 'A restrained, compact treatment for song titles and production credits.' },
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
    <div className="rounded-lg p-7 bg-[#080809] text-[#F5F6FA]">
      <h4 className="text-base font-semibold mb-4">Typography</h4>
      <dl className="divide-y divide-white/15">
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

function ProjectInfo() {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-y ${divider}`}>
      <div>
        <p className={`${muted} mb-1`}>My Role</p>
        <p className="font-medium">Graphic Designer</p>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Paid commission</p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Date</p>
        <p className="font-medium">2024</p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Deliverables</p>
        <p className="font-medium">EP front cover & back cover</p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Tools</p>
        <ProjectTools tools={['TouchDesigner', 'Adobe Photoshop', 'Adobe Illustrator', 'Canva']} />
      </div>
    </div>
  );
}

export function JBPacPage() {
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
          <p className={`${muted} mb-3`}>Graphic Design · 2024</p>
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-4">
            JB Pac
          </h1>
          <p className={`${paragraph} max-w-3xl`}>
            Commissioned cover artwork for local musician JB Pac's
            Save Your Soul EP.
          </p>
        </header>

        <section className="space-y-9">
          <div>
            <h2 className={`${sectionTitle} mb-3`}>Save Your Soul</h2>
            <p className={`${paragraph} max-w-3xl`}>
              After being discovered through my earlier free commission work,
              I was hired to design an EP cover for JB Pac. With the theme
              “Save Your Soul” as my main direction, I had creative freedom
              to explore different interpretations and present several concepts
              for the artist to choose from.
            </p>
          </div>

          <ProjectInfo />

          {/* FINAL ARTWORK */}

          <section>
            <h3 className="text-2xl font-semibold mb-3">Final artwork</h3>
            <p className={`${paragraph} max-w-3xl mb-5`}>
              The selected front cover features a luminous blue figure against
              a dark, textured background. The back cover carries the blue light
              into an atmospheric landscape with the EP title, tracklist and credits.
            </p>
            <div className="grid grid-cols-2 gap-4 md:gap-5 max-w-[760px] mx-auto items-center">
              {finalArtwork.map(artwork => (
                <ArtworkCard key={artwork.src} artwork={artwork} frame="square" />
              ))}
            </div>
          </section>

          {/* DRAFTS */}

          <section className={`border-t ${divider} pt-10 md:pt-14`}>
            <h3 className="text-2xl font-semibold mb-3">Design explorations</h3>
            <p className={`${paragraph} max-w-3xl mb-5`}>
              I explored floating silhouettes, light, halos and sky imagery
              to express the EP's spiritual theme. The drafts ranged from
              atmospheric compositions to darker, more abstract artwork.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 md:gap-5">
              {drafts.map((artwork, index) => (
                <div
                  key={artwork.src}
                  className={`min-w-0 sm:col-span-2 ${index === 3 ? 'sm:col-start-2' : ''} ${index === 4 ? 'col-span-2 w-1/2 justify-self-center sm:w-full sm:col-span-2' : ''}`}
                >
                  <ArtworkCard artwork={artwork} frame="square" />
                </div>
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

          {/* APPROACH */}

          <section className={`border-t ${divider} pt-10 md:pt-14`}>
            <h3 className="text-2xl font-semibold mb-3">Design approach</h3>
            <p className={`${paragraph} max-w-3xl`}>
              I interpreted the theme through the contrast between darkness
              and light. The glowing figure suggests a soul emerging from
              darkness, while the intense blue tones and grainy textures
              create a mysterious, expressive atmosphere. On the back cover,
              I kept the typography simple to give the artwork and tracklist
              room to breathe.
            </p>
          </section>

          {/* ARTWORK IN CONTEXT */}

          <section className={`border-t ${divider} pt-10 md:pt-14`}>
            <h3 className="text-2xl font-semibold mb-5">Artwork in context</h3>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.08fr] gap-5 md:gap-6 items-center">
              <div className="grid gap-5 md:gap-6 items-start">
                <ArtworkCard artwork={digitalPresentation} frame="natural" />
                <ArtworkCard artwork={vinylPresentation} frame="natural" />
              </div>
              <ArtworkCard artwork={sleevePresentation} frame="natural" />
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

// Default export for React.lazy; keep the named export for compatibility.
export default JBPacPage;