import {
  ArrowLeft,
  ArrowUpRight,
  Image as ImageIcon,
} from 'lucide-react';

import { Link } from 'react-router-dom';

import { ProjectTools } from '../components/ProjectTools';
import { ProjectNavigation } from '../components/ProjectNavigation';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

type Artwork = {
  label: string;
  src?: string;
  landscape?: boolean;
};

type EventDesign = {
  id: string;
  title: string;
  intro: string;
  colors: string[];
  final: Artwork[];
  drafts: Artwork[];
};

// ==========================================
// HENSON WEEK CAMPAIGN
// ==========================================

const designs: EventDesign[] = [

  {
    id: 'mural',

    title: 'Henson Week Mural',

    intro:
      'I established the campaign’s visual direction by translating the mural’s layered, organic shapes into a playful identity. Early drafts explored green color combinations, bold lettering, and different treatments of the Henson imagery.',

    colors: [
      '#84BF05',
      '#475A1F',
      '#1A2212',
      '#279C07',
      '#F23E00',
      '#E90104',
      '#EBC007',
      '#F1A001',
    ],

    final: [
      {
        label: 'Final print poster',
        src: '',
      },
      {
        label: 'Final digital signage',
        src: '',
        landscape: true,
      },
    ],

    drafts: [
      {
        label: 'Mural inspiration',
        src: '',
      },
      {
        label: 'Initial concept',
        src: '',
      },
      {
        label: 'Color exploration',
        src: '',
      },
      {
        label: 'Revised concept',
        src: '',
      },
    ],
  },

  {
    id: 'calendar',

    title: 'Henson Week Calendar',

    intro:
      'I extended the original identity into a campaign-wide calendar, using a consistent hierarchy to organize event names, dates, and locations. I also illustrated the campus statue to work within the available imagery restrictions.',

    colors: [
      '#74A008',
      '#021600',
      '#496414',
      '#A5C745',
    ],

    final: [
      {
        label: 'Final event calendar',
        src: '',
      },
    ],

    drafts: [
      {
        label: 'Initial layout',
        src: '',
      },
      {
        label: 'Revised layout',
        src: '',
      },
      {
        label: 'Illustration development',
        src: '',
      },
    ],
  },

  {
    id: 'terp-quest',

    title: 'The Great Terp Quest',

    intro:
      'I adapted the Henson Week identity to Terps After Dark’s galaxy-inspired visual style. Purple, pink, yellow, and birthday details gave the event its own character while preserving the campaign’s rounded lettering and layered shapes.',

    colors: [
      '#611E59',
      '#122606',
      '#91CA1F',
      '#50882D',
      '#F5B004',
    ],

    final: [
      {
        label: 'Final Terp Quest poster',
        src: '',
      },
    ],

    drafts: [
      {
        label: 'Original green concept',
        src: '',
      },
      {
        label: 'Alternative composition',
        src: '',
      },
      {
        label: 'Purple color exploration',
        src: '',
      },
    ],
  },

  {
    id: 'cookies',

    title: 'Cookies & Selfies',

    intro:
      'I kept the recognizable layered forms and rounded typography, introducing a candy-colored palette, celebratory details, and a Polaroid-inspired photo treatment for the birthday event.',

    colors: [
      '#EA005A',
      '#F6A4B0',
      '#F3CED2',
      '#F1BDAC',
      '#D9D59B',
      '#FFF0DE',
      '#ABC700',
    ],

    final: [
      {
        label: 'Final Cookies & Selfies poster',
        src: '',
      },
    ],

    drafts: [
      {
        label: 'Photo and layout exploration',
        src: '',
      },
      {
        label: 'Revised concept',
        src: '',
      },
    ],
  },

];

// ==========================================
// REUSABLE ARTWORK COMPONENT
// ==========================================

function ArtworkCard({
  item,
  tone,
}: {
  item: Artwork;
  tone: string;
}) {
  return (
    <figure className="min-w-0">

      <div
        className={`relative overflow-hidden rounded-xl flex items-center justify-center ${
          item.landscape
            ? 'aspect-video'
            : 'aspect-[4/5]'
        }`}
        style={{
          backgroundColor: tone + '20',
        }}
      >

        {item.src ? (

          <a
            href={item.src}
            target="_blank"
            rel="noreferrer"
            className="block w-full h-full"
          >

            <ImageWithFallback
              src={item.src}
              alt={item.label}
              className="w-full h-full object-contain"
              loading="lazy"
            />

          </a>

        ) : (

          <div className="flex flex-col items-center gap-2 p-5 text-center text-gray-500 dark:text-gray-400">

            <ImageIcon
              size={26}
              aria-hidden="true"
            />

            <span className="text-xs font-medium">
              {item.label}
            </span>

            <span className="text-xs opacity-70">
              Artwork placeholder
            </span>

          </div>

        )}

      </div>

      {item.src && (
        <figcaption className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          {item.label}
        </figcaption>
      )}

    </figure>
  );
}

// ==========================================
// COLOR PALETTE
// ==========================================

function Palette({
  colors,
}: {
  colors: string[];
}) {
  return (
    <div className="flex flex-wrap gap-3">

      {colors.map((color) => (

        <div
          key={color}
          className="text-center"
        >

          <div
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg border border-black/10 dark:border-white/15"
            style={{
              backgroundColor: color,
            }}
          />

          <span className="mt-1 block text-[10px] sm:text-xs text-gray-600 dark:text-gray-400">
            {color}
          </span>

        </div>

      ))}

    </div>
  );
}

// ==========================================
// SECTION NAVIGATION
// ==========================================

const jumpTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({
    block: 'start',
    behavior: window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
      ? 'auto'
      : 'smooth',
  });
};

// ==========================================
// STUDIO A PAGE
// ==========================================

export function StudioAPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-6 text-gray-900 dark:text-white">

      <div className="max-w-6xl mx-auto">

        {/* Back Button */}

        <Link
          to="/#work"
          className="inline-flex items-center gap-2 mb-10 text-sm text-gray-600 dark:text-gray-300 hover:text-rose-500"
        >

          <ArrowLeft size={18} />

          Back to My Work

        </Link>

        {/* Campaign Introduction */}

        <header className="mb-10">

          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            Studio A / STAMP Marketing · September 2026
          </p>

          <h1 className="font-serif text-5xl md:text-7xl tracking-tight mb-5">
            Henson Week
          </h1>

          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl">

            For Jim Henson’s 90th birthday, I developed
            a visual identity inspired by a collaborative
            mural and adapted it across three event
            promotions and a campaign-wide calendar.

          </p>

          {/* Project Information */}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-gray-900/10 dark:border-white/15 py-5 mt-8">

            <div>

              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                My Role
              </p>

              <p className="font-medium">
                Graphic Designer
              </p>

            </div>

            <div>

              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                Deliverables
              </p>

              <p className="font-medium">
                Print, digital signage & social media
              </p>

            </div>

            <div>

              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                Tools
              </p>

              <ProjectTools
                tools={[
                  'Adobe Illustrator',
                  'Procreate',
                ]}
              />

            </div>

          </div>

        </header>

        {/* Campaign Overview Gallery */}

        <section className="mb-16">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">

            {designs.map((design) => (

              <button
                key={design.id}
                type="button"
                onClick={() => jumpTo(design.id)}
                className="text-left min-w-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 rounded-xl"
              >

                <div
                  className="aspect-[4/5] rounded-xl overflow-hidden flex items-center justify-center"
                  style={{
                    backgroundColor:
                      design.colors[0] + '20',
                  }}
                >

                  {design.final[0].src ? (

                    <ImageWithFallback
                      src={design.final[0].src}
                      alt={design.title}
                      className="w-full h-full object-contain"
                    />

                  ) : (

                    <ImageIcon
                      size={32}
                      className="text-gray-500 dark:text-gray-400"
                      aria-hidden="true"
                    />

                  )}

                </div>

                <span className="flex items-start justify-between gap-2 mt-3 text-sm font-medium">

                  {design.title}

                  <ArrowUpRight
                    size={16}
                    className="shrink-0 group-hover:text-rose-500"
                  />

                </span>

              </button>

            ))}

          </div>

        </section>

        {/* Visual Identity */}

        <section className="border-t border-gray-900/10 dark:border-white/15 pt-8 mb-16">

          <h2 className="text-3xl md:text-4xl font-serif mb-5">
            Visual identity
          </h2>

          <div className="grid md:grid-cols-2 gap-8 items-start">

            <div>

              <h3 className="font-semibold text-lg mb-3">
                Original palette
              </h3>

              <Palette
                colors={designs[0].colors}
              />

              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mt-4">

                Layered greens reference the mural,
                with warm accents distinguishing
                key information.

              </p>

            </div>

            <div>

              <h3 className="font-semibold text-lg mb-3">
                Typography & illustration
              </h3>

              <ArtworkCard
                item={{
                  label:
                    'Typeface specimens and original illustration',
                  src: '',
                  landscape: true,
                }}
                tone="#84BF05"
              />

              <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">

                Rounded display lettering, condensed
                supporting text, and organic shapes
                establish the campaign’s playful
                visual language.

              </p>

            </div>

          </div>

        </section>

        {/* Individual Event Designs */}

        <div className="space-y-16">

          {designs.map((design) => (

            <section
              key={design.id}
              id={design.id}
              className="scroll-mt-28 border-t border-gray-900/10 dark:border-white/15 pt-9"
            >

              <div className="grid lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12">

                {/* Final Artwork */}

                <ArtworkCard
                  item={design.final[0]}
                  tone={design.colors[0]}
                />

                {/* Event Details */}

                <div>

                  <h2 className="text-3xl md:text-4xl font-serif mb-4">
                    {design.title}
                  </h2>

                  <p className="text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                    {design.intro}
                  </p>

                  {design.id !== 'mural' && (

                    <div className="mt-6">

                      <h3 className="font-medium mb-3">
                        Event palette
                      </h3>

                      <Palette
                        colors={design.colors}
                      />

                    </div>

                  )}

                  {design.final.slice(1).map((item) => (

                    <div
                      key={item.label}
                      className="mt-6"
                    >

                      <ArtworkCard
                        item={item}
                        tone={design.colors[0]}
                      />

                    </div>

                  ))}

                </div>

              </div>

              {/* Drafts & Iterations */}

              <div className="mt-8">

                <h3 className="text-xl font-semibold mb-4">
                  Design explorations
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

                  {design.drafts.map((item) => (

                    <ArtworkCard
                      key={item.label}
                      item={item}
                      tone={design.colors[0]}
                    />

                  ))}

                </div>

              </div>

            </section>

          ))}

        </div>

        {/* Campaign Applications */}

        <section className="mt-16 pt-8 border-t border-gray-900/10 dark:border-white/15">

          <h2 className="text-3xl md:text-4xl font-serif mb-5">
            Campaign in use
          </h2>

          <div className="grid sm:grid-cols-2 gap-5">

            <ArtworkCard
              item={{
                label: 'Digital signage in STAMP',
                src: '',
                landscape: true,
              }}
              tone="#84BF05"
            />

            <ArtworkCard
              item={{
                label: 'Printed or social media promotion',
                src: '',
                landscape: true,
              }}
              tone="#84BF05"
            />

          </div>

        </section>

        {/* Navigation */}

        <ProjectNavigation />

      </div>

    </main>
  );
}