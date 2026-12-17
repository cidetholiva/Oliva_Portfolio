import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Image as ImageIcon,
} from 'lucide-react';

import { ProjectTools } from '../components/ProjectTools';
import { ProjectNavigation } from '../components/ProjectNavigation';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

type Artwork = {
  label: string;
  src: string;
  landscape?: boolean;
  tint?: string;
};

type EventDesign = {
  id: string;
  title: string;
  description: string;
  colors: string[];
  final: Artwork[];
  drafts: Artwork[];
};

// =========================================
// COLOR PALETTES
// =========================================

const hensonPalette = [
  '#84BF05',
  '#475A1F',
  '#1A2212',
  '#279C07',
  '#F23E00',
  '#E90104',
  '#EBC007',
  '#F1A001',
];

const summerPalette = [
  '#ACD602',
  '#FEBA04',
  '#D8D0B9',
  '#869166',
  '#D0E267',
  '#BE599F',
  '#F98F03',
  '#67CDB8',
  '#EB1F29',
  '#045656',
];

// =========================================
// HENSON WEEK ARTWORK
// =========================================

const hensonDesigns: EventDesign[] = [
  {
    id: 'mural',
    title: 'Henson Week Mural',
    description:
      'The mural artwork was my starting point for the entire campaign. I used its layered shapes, playful lettering and green palette to develop a visual identity that could carry across the other events.',
    colors: hensonPalette,
    final: [
      {
        label: 'Final poster',
        src: '',
        tint: '#84BF05',
      },
      {
        label: 'Digital signage',
        src: '',
        landscape: true,
        tint: '#279C07',
      },
    ],
    drafts: [
      {
        label: 'Mural reference',
        src: '',
        tint: '#E8E4CE',
      },
      {
        label: 'Draft 1',
        src: '',
        tint: '#475A1F',
      },
      {
        label: 'Draft 2',
        src: '',
        tint: '#84BF05',
      },
      {
        label: 'Draft 3',
        src: '',
        tint: '#279C07',
      },
    ],
  },

  {
    id: 'calendar',
    title: 'Henson Week Calendar',
    description:
      'I carried the green background and rounded typography into the full event calendar. Clear text hierarchy helped organize the schedule, and I illustrated the campus statue to work within imagery restrictions.',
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
        tint: '#74A008',
      },
    ],
    drafts: [
      {
        label: 'Draft 1',
        src: '',
        tint: '#A5C745',
      },
      {
        label: 'Draft 2',
        src: '',
        tint: '#496414',
      },
      {
        label: 'Draft 3',
        src: '',
        tint: '#74A008',
      },
      {
        label: 'Original illustration',
        src: '',
        tint: '#D8D0B9',
      },
    ],
  },

  {
    id: 'terp-quest',
    title: 'The Great Terp Quest',
    description:
      'I adapted the Henson Week identity to Terps After Dark’s galaxy-inspired branding. Purple, pink and yellow accents, along with birthday-themed illustrations, gave the event its own personality.',
    colors: [
      '#611E59',
      '#122606',
      '#91CA1F',
      '#50882D',
      '#F5B004',
    ],
    final: [
      {
        label: 'Final poster',
        src: '',
        tint: '#611E59',
      },
    ],
    drafts: [
      {
        label: 'Draft 1',
        src: '',
        tint: '#91CA1F',
      },
      {
        label: 'Draft 2',
        src: '',
        tint: '#50882D',
      },
      {
        label: 'Draft 3',
        src: '',
        tint: '#F5B004',
      },
      {
        label: 'Purple variation',
        src: '',
        tint: '#611E59',
      },
    ],
  },

  {
    id: 'cookies-selfies',
    title: 'Cookies & Selfies',
    description:
      'I gave this birthday celebration a softer look using pastel colors, confetti and Polaroid-style photography, while keeping the layered shapes and rounded lettering from the campaign.',
    colors: [
      '#EA005A',
      '#F6A4B0',
      '#F3CED2',
      '#F1BDAC',
      '#D9D59B',
      '#FFF0DE',
    ],
    final: [
      {
        label: 'Final poster',
        src: '',
        tint: '#F6A4B0',
      },
    ],
    drafts: [],
  },
];

// =========================================
// SUMMER WORKSHOPS ARTWORK
// =========================================

const summerDesigns: Artwork[] = [
  {
    label: 'Create Something Great — Campaign Overview',
    src: '',
    tint: '#FEBA04',
  },
  {
    label: 'Throw the Day Away — Pottery',
    src: '',
    tint: '#ACD602',
  },
  {
    label: 'Hangin’ with the Gnomies — Ceramic Handbuilding',
    src: '',
    tint: '#BE599F',
  },
  {
    label: 'Sun’s Out, Brushes Out — Outdoor Painting',
    src: '',
    tint: '#67CDB8',
  },
];

// SHARED STYLES

const sectionTitle =
  'text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white';

const paragraph =
  'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const muted =
  'text-sm text-gray-500 dark:text-gray-400';

const divider =
  'border-gray-900/10 dark:border-white/10';

// ARTWORK COMPONENT

function ArtworkCard({
  artwork,
}: {
  artwork: Artwork;
}) {
  const frame = artwork.landscape
    ? 'aspect-video'
    : 'aspect-[4/5]';

  return (
    <figure className="min-w-0">

      {artwork.src ? (

        <a
          href={artwork.src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${artwork.label}`}
          className="group relative block overflow-hidden rounded-lg bg-black/5 dark:bg-white/5"
        >
          <ImageWithFallback
            src={artwork.src}
            alt={artwork.label}
            className="block w-full h-auto object-contain"
          />

          <span className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
            <ArrowUpRight size={16} />
          </span>
        </a>

      ) : (

        <div
          className={`${frame} flex flex-col items-center justify-center gap-3 px-4 rounded-lg text-center text-gray-800`}
          style={{
            backgroundColor: `${artwork.tint ?? '#D8D0B9'}33`,
            border: '1px solid rgba(120,120,120,0.2)',
          }}
        >
          <ImageIcon
            size={30}
            strokeWidth={1.2}
            className="opacity-50 dark:text-white"
          />

          <span className="text-sm font-medium opacity-70 dark:text-white">
            {artwork.label}
          </span>
        </div>

      )}

      {artwork.src && (
        <figcaption className={`${muted} mt-2`}>
          {artwork.label}
        </figcaption>
      )}

    </figure>
  );
}

// COLOR PALETTE COMPONENT

function Palette({
  colors,
}: {
  colors: string[];
}) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 gap-x-3 gap-y-4">

      {colors.map((color) => (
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

// CAMPAIGN INFORMATION

function CampaignInfo({
  date,
  tools,
}: {
  date: string;
  tools: string[];
}) {
  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-y ${divider}`}
    >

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
          {date}
        </p>
      </div>

      <div>
        <p className={`${muted} mb-1`}>
          Deliverables
        </p>

        <p className="font-medium">
          Print posters, digital signage & social media
        </p>
      </div>

      <div>
        <p className={`${muted} mb-1`}>
          Tools
        </p>

        <ProjectTools tools={tools} />
      </div>

    </div>
  );
}

// INDIVIDUAL HENSON EVENTS

function HensonEvent({
  event,
}: {
  event: EventDesign;
}) {
  return (
    <section
      id={event.id}
      className={`scroll-mt-28 border-t ${divider} pt-10 md:pt-14`}
    >

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-7 md:gap-12 items-start">

        <div className="space-y-4">

          {event.final.map((artwork) => (
            <ArtworkCard
              key={artwork.label}
              artwork={artwork}
            />
          ))}

        </div>

        <div className="lg:pt-3">

          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
            {event.title}
          </h3>

          <p className={paragraph}>
            {event.description}
          </p>

          <h4 className="text-base font-semibold mt-7 mb-3">
            Color palette
          </h4>

          <Palette colors={event.colors} />

        </div>

      </div>

      {event.drafts.length > 0 && (

        <div className="mt-8">

          <h4 className="text-xl font-semibold mb-4">
            Design explorations
          </h4>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

            {event.drafts.map((artwork) => (
              <ArtworkCard
                key={artwork.label}
                artwork={artwork}
              />
            ))}

          </div>

        </div>

      )}

    </section>
  );
}

// =========================================
// STUDIO A MAIN PAGE
// =========================================

export function StudioAPage() {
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

        {/* Page Header */}

        <header className="mb-12">

          <p className={`${muted} mb-3`}>
            STAMP Marketing & Communications · 2026
          </p>

          <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-4">
            Studio A
          </h1>

          <p className={`${paragraph} max-w-3xl`}>
            Visual identities and promotional campaigns for
            the University of Maryland’s campus art studio.
          </p>

          {/* Campaign Navigation */}

          <nav
            aria-label="Studio A campaigns"
            className={`mt-7 flex flex-wrap gap-x-7 gap-y-3 pb-5 border-b ${divider}`}
          >

            <a
              href="#henson-week"
              className="text-rose-600 dark:text-rose-300 hover:underline font-medium"
            >
              Henson Week ↘
            </a>

            <a
              href="#summer-workshops"
              className="text-rose-600 dark:text-rose-300 hover:underline font-medium"
            >
              Summer Workshops ↘
            </a>

          </nav>

        </header>

        {/* ================================= */}
        {/* HENSON WEEK CAMPAIGN              */}
        {/* ================================= */}

        <section
          id="henson-week"
          className="scroll-mt-28 space-y-9"
        >

          <div>

            <h2 className={`${sectionTitle} mb-3`}>
              Henson Week
            </h2>

            <p className={`${paragraph} max-w-3xl`}>
              To celebrate Jim Henson’s 90th birthday,
              I developed a visual theme inspired by the
              Henson Week mural and adapted it across
              three events and the full event calendar.
            </p>

          </div>

          <CampaignInfo
            date="September 2026"
            tools={[
              'Adobe Illustrator',
              'Procreate',
            ]}
          />

          {/* Visual Identity */}

          <section>

            <h3 className="text-2xl font-semibold mb-5">
              Visual identity
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="rounded-lg p-7 bg-[#DDE8BD] text-[#24410F]">

                <p className="text-sm font-semibold mb-3">
                  Typography
                </p>

                <p className="text-4xl sm:text-5xl font-black tracking-tight leading-none">
                  HENSON
                  <br />
                  WEEK
                </p>

                <p className="text-sm leading-relaxed mt-5">
                  Rounded display lettering paired with
                  compact supporting type for dates,
                  locations and event details.
                </p>

              </div>

              <div>

                <p className="text-base font-semibold mb-3">
                  Color palette
                </p>

                <Palette colors={hensonPalette} />

              </div>

            </div>

          </section>

          {/* Event Navigation */}

          <nav
            aria-label="Henson Week events"
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >

            {hensonDesigns.map((event) => (

              <a
                key={event.id}
                href={`#${event.id}`}
                className="group min-w-0"
              >

                <div
                  className="aspect-[4/5] rounded-lg overflow-hidden flex items-center justify-center"
                  style={{
                    backgroundColor: `${event.final[0].tint ?? '#D8D0B9'}33`,
                  }}
                >

                  {event.final[0].src ? (

                    <ImageWithFallback
                      src={event.final[0].src}
                      alt=""
                      className="w-full h-full object-cover"
                    />

                  ) : (

                    <ImageIcon
                      size={28}
                      strokeWidth={1.2}
                      className="opacity-50"
                    />

                  )}

                </div>

                <div className="mt-2 text-sm font-medium group-hover:text-rose-500 flex items-center justify-between gap-2">

                  {event.title}

                  <ArrowUpRight
                    size={15}
                    className="shrink-0"
                  />

                </div>

              </a>

            ))}

          </nav>

          {/* Individual Events */}

          {hensonDesigns.map((event) => (
            <HensonEvent
              key={event.id}
              event={event}
            />
          ))}

          {/* Final Campaign Mockups */}

          <section className="pt-4">

            <h3 className="text-2xl font-semibold mb-4">
              Campaign in use
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <ArtworkCard
                artwork={{
                  label: 'Print poster mockup',
                  src: '',
                  landscape: true,
                  tint: '#84BF05',
                }}
              />

              <ArtworkCard
                artwork={{
                  label: 'Digital signage mockup',
                  src: '',
                  landscape: true,
                  tint: '#475A1F',
                }}
              />

            </div>

          </section>

        </section>

        {/* ================================= */}
        {/* SUMMER WORKSHOPS CAMPAIGN         */}
        {/* ================================= */}

        <section
          id="summer-workshops"
          className={`mt-20 md:mt-24 pt-12 scroll-mt-28 space-y-9 border-t ${divider}`}
        >

          <div>

            <h2 className={`${sectionTitle} mb-3`}>
              Summer Workshops
            </h2>

            <p className={`${paragraph} max-w-3xl`}>
              A summer promotional campaign for Studio A,
              featuring a main event poster and individual
              workshop designs. Each piece follows the
              studio’s existing visual identity while giving
              the featured activity its own personality.
            </p>

          </div>

          <CampaignInfo
            date="July 2026"
            tools={['Adobe Illustrator']}
          />

          {/* Final Designs */}

          <section>

            <h3 className="text-2xl font-semibold mb-4">
              Final designs
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-7">

              {summerDesigns.map((artwork) => (
                <ArtworkCard
                  key={artwork.label}
                  artwork={artwork}
                />
              ))}

            </div>

          </section>

          {/* Brand Identity */}

          <section>

            <h3 className="text-2xl font-semibold mb-4">
              Working within the brand
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              <div>

                <h4 className="font-semibold mb-2">
                  Color & pattern
                </h4>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Used Studio A’s established bright colors
                  and organic patterned backgrounds to
                  connect the workshop promotions.
                </p>

              </div>

              <div>

                <h4 className="font-semibold mb-2">
                  Typography
                </h4>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Bold uppercase headlines and selective
                  underlining emphasize playful event names.
                  Supporting details use smaller, more
                  compact lettering.
                </p>

              </div>

              <div>

                <h4 className="font-semibold mb-2">
                  Photography
                </h4>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Black-and-white images show the actual
                  activities, standing out against the
                  colorful backgrounds without competing
                  with the event information.
                </p>

              </div>

            </div>

          </section>

          {/* Color Palette & Typography */}

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">

            <div>

              <h3 className="text-2xl font-semibold mb-4">
                Color palette
              </h3>

              <Palette colors={summerPalette} />

            </div>

            <div className="rounded-lg bg-[#67CDB8] text-[#045656] p-7 sm:p-9">

              <p className="text-xs font-semibold uppercase tracking-widest mb-5">
                Typography
              </p>

              <p className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl leading-tight">

                SUN’S OUT,

                <br />

                <span className="underline underline-offset-8 decoration-4">
                  BRUSHES OUT
                </span>

              </p>

              <p className="mt-5 text-sm font-medium">
                OUTDOOR PAINTING AT THE MEMORIAL CHAPEL
              </p>

            </div>

          </section>

        </section>

        {/* Navigation */}

        <div className={`mt-16 pt-8 border-t ${divider}`}>

          <ProjectNavigation />

        </div>

      </div>

    </main>
  );
}