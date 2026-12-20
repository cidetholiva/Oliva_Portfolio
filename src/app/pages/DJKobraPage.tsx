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


/* Client photography */

const clientPhotos: Artwork[] = [
  {
    label: 'Client-provided photo 1',
    src: asset(
      '090bbfd8-2f1e-4f04-b1eb-60ab82932b9a_rw_600.JPEG',
      'ca2224e7e17b2f38249b314d5a2752c7'
    ),
  },
  {
    label: 'Client-provided photo 2',
    src: asset(
      'd0656cd1-77e8-429c-b3b6-c3f060fd058b_rw_600.JPEG',
      '9338d26802ed954bb5f7dd8066e5f412'
    ),
  },
];


/* Sourced photography */

const sourcedPhotos: Artwork[] = [
  {
    label: 'Performance still sourced from Instagram Reel',
    src: asset(
      'ee7ccd7e-5495-470d-8ab9-e2f9de1d6511_rw_1200.jpg',
      '76c09b966fa7269c6975b8317f908008'
    ),
  },
  {
    label: 'Alternate performance still sourced from Instagram Reel',
    src: asset(
      'e2d60129-1fbe-47db-bae8-d7b4ce0ad401_rw_1200.jpg',
      'a7207a6014ed0f386734c6fbc3946dfe'
    ),
  },
];

const editedPhoto: Artwork = {
  label: 'Edited performance photo',
  src: asset(
    '3886568f-07e6-45d5-89bc-1cf5919b4011_rw_600.png',
    'db1a0dccb8c42871281e0d2bb15641d7'
  ),
};


/* Brand assets */

const sourcedLogo: Artwork = {
  label: 'DJ Kobra logo sourced from Instagram',
  src: asset(
    '25102184-82af-4817-b81c-6a9ea0ef9c49_rw_1200.jpg',
    '80a203e4eadbc10e2745b58ec9f6e7f3'
  ),
};


/* Updated second logo */

const editedLogo: Artwork = {
  label: 'DJ Kobra logo prepared for the campaign',
  src: asset(
    '27cef921-c4fb-4480-81e2-44c8fe39a355_rw_1200.png',
    'e440f8165695ab347f0cfbdfc615c058'
  ),
};


/* Design explorations */

const drafts: Artwork[] = [
  {
    label: 'Pink performance portrait and split heading',
    src: asset(
      '355db793-24c4-4637-8d08-d438d711b468_rw_600.png',
      'b1cada8f331453ed66b4d300ac9e56ed'
    ),
  },
  {
    label: 'Crowd-focused composition',
    src: asset(
      '22b1519e-8e33-4df3-ac1b-26f164213bdd_rw_600.png',
      '2e736ce358c24a235e7e8871795ca590'
    ),
  },
  {
    label: 'Pink close-up and white typography',
    src: asset(
      '1a8e7f24-fc86-4eca-910b-01ac8c835078_rw_600.png',
      '0ef17de29183748b9f039be7b8a9e421'
    ),
  },
  {
    label: 'DJ booth composition',
    src: asset(
      'c2bf5879-b35b-4093-9320-8a5114e69581_rw_600.png',
      '640ebdfee1237e819d92ed2eac58ba20'
    ),
  },
  {
    label: 'Brick-wall portrait',
    src: asset(
      'fc28e73d-8840-4b47-a27f-3b1edb289895_rw_600.png',
      '769935783b162f4efe1d740a433b32c4'
    ),
  },
  {
    label: 'Black-and-white halftone portrait',
    src: asset(
      'f5bc5d26-41d6-470e-89db-35aea4bf3c3c_rw_600.png',
      'b6a20279f9a9fe8190a1ec5631066be2'
    ),
  },
  {
    label: 'High-contrast halftone typography',
    src: asset(
      '5ed72d0e-d08d-4095-92bc-937a080421e2_rw_600.png',
      '1c2c8e725f7a9088f93d26f5e743c549'
    ),
  },
  {
    label: 'Layered photo collage',
    src: asset(
      '89f88364-a74d-453d-87ed-89e6b0afc2c9_rw_600.png',
      '4f169b83cb137505ddb6199503963716'
    ),
  },
];


/* Final designs */

const finalDesign: Artwork = {
  label: 'Kobra’s Afrolooneys — approved design',
  src: asset(
    '59090a37-1ca8-4340-ada7-d9564f82b042_rw_600.png',
    'e5a0702853e00e2d33b19341e26dd88c'
  ),
};

const contextDesign: Artwork = {
  label: 'Campaign artwork in a poster presentation',
  src: asset(
    'a64f9a83-8390-4cc9-a065-de37781232bc_rw_600.jpeg',
    '49579751c4e5831c6bdaccb266ee443d'
  ),
};


/* Visual identity */

const palette = [
  '#FF1F8B',
  '#F6AEC6',
  '#522336',
  '#2D2326',
  '#101010',
  '#FFFFFF',
];

const typefaces = [
  {
    role: 'Event title',
    name: 'Bold display sans-serif',
    usage:
      'Large, tightly spaced uppercase lettering makes the event name the focal point.',
  },
  {
    role: 'Event details',
    name: 'Bold sans-serif',
    usage:
      'Compact dates and times create a clear, scan-friendly hierarchy.',
  },
  {
    role: 'Supporting text',
    name: 'Light sans-serif',
    usage:
      'Smaller, restrained lettering supports the title without competing with it.',
  },
];

const sectionTitle =
  'text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white';

const paragraph =
  'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const muted =
  'text-sm text-gray-500 dark:text-gray-400';

const divider =
  'border-gray-900/10 dark:border-white/10';


/* Image hover captions and expanded viewer */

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


/* Color palette */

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


/* Typography */

function TypographyCard() {
  return (
    <div className="rounded-lg p-7 bg-[#2D2326] text-white">

      <h4 className="text-base font-semibold mb-4">
        Typography
      </h4>

      <dl className="divide-y divide-white/20">

        {typefaces.map(font => (
          <div
            key={font.role}
            className="py-4 first:pt-0 last:pb-0"
          >

            <dt className="text-xs font-semibold uppercase tracking-wide">
              {font.role}
            </dt>

            <dd className="mt-1 text-xl md:text-2xl font-semibold leading-tight">
              {font.name}
            </dd>

            <dd className="mt-1 text-sm opacity-80">
              {font.usage}
            </dd>

          </div>
        ))}

      </dl>

    </div>
  );
}


/* Campaign metadata */

function CampaignInfo() {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-y ${divider}`}>

      <div>
        <p className={`${muted} mb-1`}>
          My Role
        </p>

        <p className="font-medium">
          Graphic Designer
        </p>
      </div>

      <div>
        <p className={`${muted} mb-1`}>
          Date
        </p>

        <p className="font-medium">
          November 2026
        </p>
      </div>

      <div>
        <p className={`${muted} mb-1`}>
          Deliverables
        </p>

        <p className="font-medium">
          Event promotional graphics
        </p>
      </div>

      <div>
        <p className={`${muted} mb-1`}>
          Tools
        </p>

        <ProjectTools tools={['Canva']} />
      </div>

    </div>
  );
}


/* Main project page */

export function DJKobraPage() {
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


        {/* Page header */}

        <header className="mb-12">

          <p className={`${muted} mb-3`}>
            Graphic Design · November 2026
          </p>

          <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-4">
            DJ Kobra × Looney’s
          </h1>

          <p className={`${paragraph} max-w-3xl`}>
            Event promotional design for Kobra's Afrolooneys, combining
            self-sourced performance imagery, photo editing and a pink
            nightlife aesthetic.
          </p>

        </header>


        <section className="space-y-9">

          {/* Overview */}

          <div>

            <h2 className={`${sectionTitle} mb-3`}>
              Kobra’s Afrolooneys
            </h2>

            <p className={`${paragraph} max-w-3xl`}>
              The client provided the event information, two photographs
              and a request for a pink theme. With creative freedom over
              the layout and visual direction, I took the initiative to
              find imagery that better captured the energy of a live
              DJ performance.
            </p>

          </div>


          <CampaignInfo />


          {/* Client photography */}

          <section>

            <h3 className="text-2xl font-semibold mb-5">
              Client-provided photography
            </h3>

            <div className="grid grid-cols-2 gap-4 md:gap-5 items-start">

              {clientPhotos.map(artwork => (
                <ArtworkCard
                  key={artwork.src}
                  artwork={artwork}
                  frame="natural"
                />
              ))}

            </div>

          </section>


          {/* Photo editing */}

          <section className={`border-t ${divider} pt-10 md:pt-14`}>

            <h3 className="text-2xl font-semibold mb-3">
              Sourcing &amp; photo editing
            </h3>

            <p className={`${paragraph} max-w-3xl mb-5`}>
              I explored DJ Kobra's Instagram and selected stills from
              his performance Reels. I edited the imagery, refined the crop
              and applied filters to create the atmosphere I wanted for
              the event.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.04fr] gap-5 md:gap-6 items-center">

              <div className="space-y-4 md:space-y-5">

                {sourcedPhotos.map(artwork => (
                  <ArtworkCard
                    key={artwork.src}
                    artwork={artwork}
                    frame="natural"
                  />
                ))}

              </div>

              <ArtworkCard
                artwork={editedPhoto}
                frame="natural"
              />

            </div>

          </section>


          {/* Brand assets */}

          <section className={`border-t ${divider} pt-10 md:pt-14`}>

            <h3 className="text-2xl font-semibold mb-3">
              Brand assets
            </h3>

            <p className={`${paragraph} max-w-3xl mb-5`}>
              I also sourced the logos needed for the campaign. I located
              DJ Kobra's existing logo in an Instagram post and prepared
              a clean version to incorporate into the layouts.
            </p>

            <div className="grid grid-cols-2 gap-4 md:gap-5 items-center">

              <ArtworkCard
                artwork={sourcedLogo}
                frame="natural"
              />

              <ArtworkCard
                artwork={editedLogo}
                frame="natural"
              />

            </div>

          </section>


          {/* Design explorations */}

          <section className={`border-t ${divider} pt-10 md:pt-14`}>

            <h3 className="text-2xl font-semibold mb-3">
              Design explorations
            </h3>

            <p className={`${paragraph} max-w-3xl mb-5`}>
              I developed eight concepts, exploring different photographs,
              type placement, pink color treatments, halftone textures
              and collage layouts. The early Afrogiving directions
              evolved into the final Afrolooneys artwork.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">

              {drafts.map(artwork => (
                <ArtworkCard
                  key={artwork.src}
                  artwork={artwork}
                  frame="portrait"
                />
              ))}

            </div>

          </section>


          {/* Visual identity */}

          <section className={`border-t ${divider} pt-10 md:pt-14`}>

            <h3 className="text-2xl font-semibold mb-5">
              Visual identity
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <TypographyCard />

              <div>

                <h4 className="text-base font-semibold mb-3">
                  Color palette
                </h4>

                <Palette />

              </div>

            </div>

          </section>


          {/* Final design */}

          <section className={`border-t ${divider} pt-10 md:pt-14`}>

            <h3 className="text-2xl font-semibold mb-3">
              Final design
            </h3>

            <p className={`${paragraph} max-w-3xl mb-5`}>
              The selected design pairs the sourced performance photograph
              with a rich pink color treatment, subtle grain and bold
              typography. I wanted it to feel like a nightlife poster
              rather than a standard event announcement, while keeping
              the date, time and venue easy to find.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 items-center max-w-[920px] mx-auto">

              <ArtworkCard
                artwork={finalDesign}
                frame="portrait"
              />

              <ArtworkCard
                artwork={contextDesign}
                frame="natural"
              />

            </div>

          </section>

        </section>


        {/* Bottom navigation */}

        <div className={`mt-16 pt-8 border-t ${divider}`}>
          <ProjectNavigation />
        </div>

      </div>

    </main>
  );
}

export default DJKobraPage;