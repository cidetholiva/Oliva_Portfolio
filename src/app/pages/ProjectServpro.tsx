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

/* TESTIMONIAL DESIGNS */

const testimonials: Artwork[] = [
  {
    label: 'Testimonial 1',
    src: asset(
      '72ac40e9-0411-4f99-a1d7-3d58918a2300_rw_600.png',
      '9746139067e568fb4ac297eb3a36e5d2'
    ),
  },
  {
    label: 'Testimonial 2',
    src: asset(
      '0afeba31-9380-451b-b66e-354345fb9bc1_rw_600.png',
      '812ec7b3b5a0dcb3c2d23eeb54701e25'
    ),
  },
  {
    label: 'Testimonial 3',
    src: asset(
      '7af5cba4-0fb4-4e12-ac88-df0c969c8b1b_rw_600.png',
      '558272d0e86ea3c9214da105bf06fb27'
    ),
  },
  {
    label: 'Testimonial 4',
    src: asset(
      '8b3d9e45-f7ae-40f3-b4b7-03b738eef39d_rw_600.png',
      '35e53c3c091f4e664017e0a71fcc9eb8'
    ),
  },
  {
    label: 'Testimonial 5',
    src: asset(
      '59901514-3f4a-44ae-b89e-e3cc96fbb63b_rw_600.png',
      'e3ce029e57c485514b5091936aa3d3b7'
    ),
  },
  {
    label: 'Testimonial 6',
    src: asset(
      '0261d974-6853-4e38-9fa5-b5f42a1fac9b_rw_600.png',
      '4d5f2bfb9385aaaa8e31fd583dcc7622'
    ),
  },
];

/* TRANSPARENT INSTAGRAM GIF */

const instagramPresentation: Artwork = {
  label: 'Instagram feed presentation',
  src: asset(
    '9257129d-0c26-40d9-a789-c78d583665ff_rw_600.gif',
    '4d8e0256fdae5ffe98f4bdc108da7a2e'
  ),
};

/* COLOR PALETTE */

const palette = [
  '#78C9E2',
  '#39866E',
  '#812E1F',
  '#1D2B39',
];

/* SHARED STYLES */

const sectionTitle =
  'text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white';

const paragraph =
  'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const muted =
  'text-sm text-gray-500 dark:text-gray-400';

const divider =
  'border-gray-900/10 dark:border-white/10';

/* ARTWORK CARD */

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
              style={{
                borderRadius: '12px',
              }}
            />

            {/* Hover caption */}

            <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-black/80 px-3 py-3 text-sm font-medium text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity duration-200">
              {artwork.label}
            </span>

          </button>

        </Dialog.Trigger>

        {/* Enlarged artwork viewer */}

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

/* COLOR PALETTE COMPONENT */

function Palette() {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 gap-x-3 gap-y-4">

      {palette.map(color => (

        <div key={color} className="min-w-0">

          <div
            className="h-11 sm:h-14 rounded-md border border-black/10 dark:border-white/15"
            style={{
              backgroundColor: color,
            }}
          />

          <p className="mt-1.5 text-[10px] sm:text-xs text-gray-600 dark:text-gray-400 font-mono">
            {color}
          </p>

        </div>

      ))}

    </div>
  );
}

/* CAMPAIGN INFORMATION */

function CampaignInfo() {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-y ${divider}`}>

      <div>

        <p className={`${muted} mb-1`}>
          My Role
        </p>

        <p className="font-medium">
          Marketing Intern
        </p>

      </div>

      <div>

        <p className={`${muted} mb-1`}>
          Date
        </p>

        <p className="font-medium">
          2023
        </p>

      </div>

      <div>

        <p className={`${muted} mb-1`}>
          Deliverables
        </p>

        <p className="font-medium">
          Social media posts, Instagram Reels & TikToks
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

/* SERVPRO PROJECT PAGE */

export function ProjectServpro() {
  return (

    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">

      <div className="max-w-6xl mx-auto">

        {/* Back button */}

        <Link
          to="/#work"
          className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-rose-500 mb-8"
        >
          <ArrowLeft size={17} />
          Back to My Work
        </Link>

        {/* Project header */}

        <header className="mb-12">

          <p className={`${muted} mb-3`}>
            Marketing Internship · 2023
          </p>

          <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-4">
            SERVPRO
          </h1>

          <p className={`${paragraph} max-w-3xl`}>
            Social media design and marketing content for a
            restoration company specializing in water, fire
            and mold damage.
          </p>

        </header>

        {/* CUSTOMER TESTIMONIALS */}

        <section className="space-y-9">

          <div>

            <h2 className={`${sectionTitle} mb-3`}>
              Customer testimonials
            </h2>

            <p className={`${paragraph} max-w-3xl`}>
              As a marketing intern, I created weekly
              testimonial posts based on customer reviews.
              I had creative freedom as long as each
              design featured water, mold or fire, alongside
              the company logo, star rating and review.
            </p>

          </div>

          <CampaignInfo />

          {/* FINAL DESIGNS */}

          <section>

            <h3 className="text-2xl font-semibold mb-5">
              Final designs
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">

              {testimonials.map(artwork => (

                <ArtworkCard
                  key={artwork.label}
                  artwork={artwork}
                />

              ))}

            </div>

          </section>

          {/* DESIGN APPROACH & COLOR PALETTE */}

          <section className={`border-t ${divider} pt-10 md:pt-14 grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-12 items-start`}>

            <div>

              <h3 className="text-2xl font-semibold mb-3">
                Design approach
              </h3>

              <p className={paragraph}>
                I experimented with textures, photography
                and different layouts inspired by the services
                SERVPRO provides. Each post had its own look,
                while recognizable branding and star ratings
                kept the series consistent and put customer
                experiences at the center of the design.
              </p>

            </div>

            <div>

              <h3 className="text-2xl font-semibold mb-4">
                Color palette
              </h3>

              <Palette />

            </div>

          </section>

          {/* SOCIAL MEDIA MARKETING */}

          <section className={`border-t ${divider} pt-10 md:pt-14 grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-12 items-center`}>

            {/* Transparent animated Instagram presentation */}

            <div className="mx-auto w-full max-w-md">

              <ArtworkCard
                artwork={instagramPresentation}
                frame="natural"
              />

            </div>

            <div>

              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
                Social media marketing
              </h3>

              <p className={paragraph}>
                Beyond the weekly testimonial graphics,
                I took the initiative to create Instagram Reels and TikToks, 
                helping increase likes per post by approximately 90% through short-form video content.
              </p>

            </div>

          </section>

        </section>

        {/* PROJECT NAVIGATION */}

        <div className={`mt-16 pt-8 border-t ${divider}`}>

          <ProjectNavigation />

        </div>

      </div>

    </main>
  );
}