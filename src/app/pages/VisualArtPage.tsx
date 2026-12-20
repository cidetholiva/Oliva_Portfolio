import { useState } from 'react';
import { ArrowDownRight, X, ZoomIn } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';

import { ImageWithFallback } from '../components/figma/ImageWithFallback';

import {
  BackToMyWork,
  ProjectNavigation,
} from '../components/ProjectNavigation';

const cdn =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/';

type Artwork = {
  title: string;
  medium?: string;
  src: string;
};

/* ========================================
   AP 2D STUDIO ART
======================================== */

const book: Artwork = {
  title: 'Book of Illusions',
  medium: 'Colored pencils, marker',
  src: `${cdn}95ab2cce-cbe1-47bb-8ee1-e7c9bd6cea27_rw_1200.png?h=371a3067f0c26e41cff07d0d8de3a87b`,
};

const skin: Artwork = {
  title: 'Skin',
  medium: 'Charcoal',
  src: `${cdn}5bcd33f0-b1a5-4b24-8130-9a2cffa93e8d_rw_600.png?h=bc7a9926ac8f119b93a5db82b18a9aea`,
};

const peppersAndSardonic: Artwork = {
  title: 'Peppers · Sardonic',
  medium: 'Oil pastels · Mixed media',
  src: `${cdn}d1001cd1-0d94-4fdf-a7c7-18c2ab30933d_rw_1200.png?h=6a6667300b8533069b2ccb2b36e81f4c`,
};

/* ========================================
   ARTT100
======================================== */

const glassStudies: Artwork = {
  title: 'Pilsner & Beefeater · Glass Half Full',
  medium: 'Pencil · Charcoal',
  src: `${cdn}812ba743-adc9-4e37-82e0-91cf5d9b40ad_rw_1200.png?h=5ced27ceb2c3cfe866137aafc0fa210e`,
};

const stillLife: Artwork[] = [
  {
    title: 'Dialing COVID',
    src: `${cdn}b512d1de-ee96-4d75-929f-d97f8f03fd79_rw_600.png?h=a936808078557bda4069bbbd66f5aa25`,
  },
  {
    title: 'Converse',
    src: `${cdn}b2dc89df-5242-43dd-be5a-ff83521e3957_rw_600.png?h=82ffb6f64b3987ca0edc3ccc802f5f17`,
  },
];

const portraitsAndStudies: Artwork[] = [
  {
    title: "That's Bananas!",
    medium: 'Pencil',
    src: `${cdn}1ded388b-7b0c-4f22-a0c5-fddc0b730b2b_rw_600.png?h=bcbba810e03e1f072c5fbf41bb3cf89e`,
  },
  {
    title: 'Saucy',
    medium: 'Charcoal',
    src: `${cdn}f0eb31e2-1d95-4647-9688-d2bd8822c03f_rw_600.png?h=3ebf8fd9ca2e493e2d66ed7804f8ae5e`,
  },
  {
    title: 'Self Portrait',
    medium: 'Pencil',
    src: `${cdn}bf6ca18c-90dd-4973-bfd5-090c828b3a3d_rw_600.png?h=c60c05950a8fc5e71cafd86bdd2f01a9`,
  },
];

/* ========================================
   PRINTMAKING LITHOGRAPHY
======================================== */

const prints: Artwork[] = [
  {
    title: 'The Kishin · Spooky Bones',
    medium: 'Ink',
    src: `${cdn}528bd694-cc10-4a3e-b606-726f0d4cf4e6_rw_600.png?h=8f578eb5b123a8f9dee74cb0ea062752`,
  },
  {
    title: 'Find Yourself',
    medium: 'Ink',
    src: `${cdn}6e23f042-ee24-456e-8fc3-bc52f27e5f4e_rw_600.png?h=62f80ee8adbf79a09d962d089f0dc18f`,
  },
];

/* ========================================
   SECTIONS & SHARED STYLES
======================================== */

const sections = [
  {
    id: 'ap-2d-studio-art',
    title: 'AP 2D Studio Art',
  },
  {
    id: 'artt100',
    title: 'ARTT100',
  },
  {
    id: 'printmaking',
    title: 'Printmaking Lithography',
  },
];

const paragraph =
  'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const sectionTitle =
  'text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white';

const backButton =
  'inline-flex items-center gap-2 mb-8 px-5 py-3 rounded-full bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-800 dark:text-white hover:scale-105 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500';

/* ========================================
   ARTWORK CARD
======================================== */

function ArtworkCard({
  artwork,
  ratio = '4 / 3',
}: {
  artwork: Artwork;
  ratio?: string;
}) {
  return (
    <Dialog.Root>

      <Dialog.Trigger asChild>

        <button
          type="button"
          aria-label={`Enlarge ${artwork.title}`}
          className="group relative block w-full min-w-0 overflow-hidden rounded-2xl bg-white/75 dark:bg-white/5 shadow-md cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500"
          style={{
            aspectRatio: ratio,
          }}
        >

          <ImageWithFallback
            src={artwork.src}
            alt={artwork.title}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 block w-full h-full object-contain"
          />

          {/* Hover caption */}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pb-4 pt-10 text-left text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
          >

            <span>

              <span className="block font-semibold">
                {artwork.title}
              </span>

              {artwork.medium && (
                <span className="mt-1 block text-sm text-white/85">
                  {artwork.medium}
                </span>
              )}

            </span>

            <ZoomIn
              size={22}
              className="shrink-0"
            />

          </span>

        </button>

      </Dialog.Trigger>

      {/* Enlarged artwork */}

      <Dialog.Portal>

        <Dialog.Overlay
          className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-sm"
        />

        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-[201] w-[94vw] max-w-6xl -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-neutral-950 text-white shadow-2xl outline-none"
        >

          <div className="flex items-center justify-between gap-4 p-4">

            <div>

              <Dialog.Title className="font-semibold">
                {artwork.title}
              </Dialog.Title>

              <Dialog.Description className="text-sm text-white/75">
                {artwork.medium ?? 'Studio art'}
              </Dialog.Description>

            </div>

            <Dialog.Close asChild>

              <button
                type="button"
                aria-label="Close image"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
              >

                <X
                  size={22}
                  aria-hidden="true"
                />

              </button>

            </Dialog.Close>

          </div>

          <div className="flex h-[75dvh] items-center justify-center px-3 pb-4">

            <ImageWithFallback
              src={artwork.src}
              alt={artwork.title}
              className="block h-full w-full object-contain"
            />

          </div>

        </Dialog.Content>

      </Dialog.Portal>

    </Dialog.Root>
  );
}

/* ========================================
   STUDIO ART FOUNDATIONS PAGE
======================================== */

export function VisualArtPage() {

  const [activeSection, setActiveSection] =
    useState(sections[0].id);

  function jumpToSection(id: string) {

    setActiveSection(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    });

  }

  return (
    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">

      <div className="max-w-6xl mx-auto">

        {/* Back to homepage archive */}

        <BackToMyWork className={backButton} />

        {/* Header */}

        <header className="mb-10">

          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
            Animation & Art · 2023 and earlier
          </p>

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent mb-4">
            Studio Art Foundations
          </h1>

          <p className={`${paragraph} max-w-4xl`}>
            A collection of traditional artwork exploring
            observation, perspective, shading, color, and
            visual storytelling through drawing, mixed media,
            and lithography.
          </p>

          {/* Tags */}

          <div className="flex flex-wrap gap-2 mt-5">

            {[
              'Drawing',
              'Mixed Media',
              'Still Life',
              'Printmaking',
            ].map(tag => (

              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-rose-400/15 text-rose-600 dark:text-rose-300 text-sm"
              >
                {tag}
              </span>

            ))}

          </div>

          {/* MICA-style section buttons */}

          <nav
            aria-label="Studio art sections"
            className="mt-7 flex flex-wrap gap-3 sm:gap-4"
          >

            {sections.map(section => (

              <button
                key={section.id}
                type="button"
                onClick={() => jumpToSection(section.id)}
                aria-controls={section.id}
                aria-pressed={activeSection === section.id}
                className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm sm:text-base font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 hover:bg-gradient-to-r hover:from-rose-500 hover:to-pink-500 hover:text-white hover:shadow-lg hover:shadow-rose-500/25 ${
                  activeSection === section.id
                    ? 'border-transparent bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-500/25'
                    : 'bg-white/75 dark:bg-white/10 text-gray-900 dark:text-white border-white/50 dark:border-white/10'
                }`}
              >

                {section.title}

                <ArrowDownRight
                  size={18}
                  aria-hidden="true"
                />

              </button>

            ))}

          </nav>

        </header>

        {/* Project details */}

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-gray-900/10 dark:border-white/10 mb-12">

          <div>

            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              My Role
            </dt>

            <dd className="font-medium">
              Artist
            </dd>

          </div>

          <div>

            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Timeline
            </dt>

            <dd className="font-medium">
              2023 and earlier
            </dd>

          </div>

          <div>

            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Mediums
            </dt>

            <dd className="font-medium">
              Pencil, charcoal, colored pencils,
              marker, oil pastels, ink & mixed media
            </dd>

          </div>

        </dl>

        <div className="space-y-14 md:space-y-20">

          {/* ========================================
              AP 2D STUDIO ART
          ======================================== */}

          <section
            id="ap-2d-studio-art"
            className="scroll-mt-28 space-y-5 md:space-y-6"
          >

            <div>

              <h2 className={`${sectionTitle} mb-3`}>
                AP 2D Studio Art
              </h2>

              <p className={`${paragraph} max-w-4xl`}>
                Explorations of optical illusion,
                portraiture, color, texture, and
                experimental composition through
                different mediums.
              </p>

            </div>

            {/* Book of Illusions and Skin */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">

              <ArtworkCard artwork={book} />

              <ArtworkCard artwork={skin} />

            </div>

            {/* Peppers and Sardonic */}

            <ArtworkCard
              artwork={peppersAndSardonic}
              ratio="16 / 9"
            />

          </section>

          {/* ========================================
              ARTT100
          ======================================== */}

          <section
            id="artt100"
            className="scroll-mt-28 border-t border-gray-900/10 dark:border-white/10 pt-10 space-y-5 md:space-y-6"
          >

            <div>

              <h2 className={`${sectionTitle} mb-3`}>
                ARTT100
              </h2>

              <h3 className="text-lg md:text-xl font-semibold mb-2">
                Still Lifes & Self Portrait
              </h3>

              <p className={`${paragraph} max-w-4xl`}>
                Observational drawings focusing on
                proportion, light, shadows, reflective
                surfaces, and the details of everyday
                objects.
              </p>

            </div>

            {/* Glass studies */}

            <ArtworkCard
              artwork={glassStudies}
              ratio="16 / 9"
            />

            {/* Dialing COVID and Converse */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">

              {stillLife.map(artwork => (

                <ArtworkCard
                  key={artwork.title}
                  artwork={artwork}
                  ratio="4 / 3"
                />

              ))}

            </div>

            {/* Three portrait artworks */}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-6">

              {portraitsAndStudies.map(artwork => (

                <ArtworkCard
                  key={artwork.title}
                  artwork={artwork}
                  ratio="3 / 4"
                />

              ))}

            </div>

          </section>

          {/* ========================================
              PRINTMAKING LITHOGRAPHY
          ======================================== */}

          <section
            id="printmaking"
            className="scroll-mt-28 border-t border-gray-900/10 dark:border-white/10 pt-10 space-y-5 md:space-y-6"
          >

            <div>

              <h2 className={`${sectionTitle} mb-3`}>
                Printmaking Lithography
              </h2>

              <p className={`${paragraph} max-w-4xl`}>
                Ink-based prints exploring expressive
                line work, contrast, texture, and
                imaginative characters.
              </p>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">

              {prints.map(artwork => (

                <ArtworkCard
                  key={artwork.title}
                  artwork={artwork}
                />

              ))}

            </div>

          </section>

          {/* ========================================
              WHAT I LEARNED
          ======================================== */}

          <section className="border-t border-gray-900/10 dark:border-white/10 pt-10">

            <h2 className={`${sectionTitle} mb-4`}>
              What I Learned
            </h2>

            <p className={`${paragraph} max-w-4xl`}>
              These projects helped me develop my
              understanding of shading, highlights,
              value, texture, and composition, while
              strengthening my observational skills
              and ability to work with different mediums.
              I also explored ways to express ideas
              through visual contrast, surreal imagery,
              and traditional mark-making techniques.
            </p>

          </section>

        </div>

        {/* Shared project navigation */}

        <ProjectNavigation />

      </div>

    </main>
  );
}

export default VisualArtPage;