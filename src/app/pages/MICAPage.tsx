import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowLeft, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { ProjectTools } from '../components/ProjectTools';
import { ProjectNavigation } from '../components/ProjectNavigation';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const cdn =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/';

type Artwork = {
  label: string;
  src: string;
};

const artwork = (label: string, file: string, hash: string): Artwork => ({
  label,
  src: `${cdn}${file}?h=${hash}`,
});

// MULTIRACIAL HERITAGE MONTH ASSETS

const mhmPalette = [
  '#F62AFA',
  '#4C0775',
  '#19185F',
  '#2A35B3',
  '#02FBB3',
  '#09FC7C',
  '#0987B1',
  '#DE00C6',
];

const mhmTools = [
  'Adobe Illustrator',
  'Procreate',
  'Adobe Photoshop',
];

const clientMoodboard = [
  artwork(
    'Client mood board — Multidimensional Me',
    'bd7949fe-2c93-4857-ad5d-85b42859b376_rw_600.png',
    '9af9d13ec1bdf6728349938388edebe3'
  ),
  artwork(
    'Client mood board — Intersectionality and the spiderweb',
    '8061c631-077b-412c-900a-c5f0be32aa37_rw_600.png',
    '3ec513e057186ee8078ed0cd44b0c342'
  ),
];

const designerMoodboard = [
  artwork(
    'Halftone and kaleidoscopic colors',
    'a885597f-0964-4686-8644-303d0a1a0eb9_rw_600.jpg',
    '66a8e1f56337a703e845fa4cf63906e1'
  ),
  artwork(
    'Spider-Verse — dimensional movement',
    '125d670b-6539-4a7f-abfb-658f465049c5_rw_600.jpg',
    '4205bdeee91c80e224b0dded4ce00bf3'
  ),
  artwork(
    'Spider-Verse — fractured panels',
    'c2529e54-91d0-4338-a08d-6b93f1bda3be_rw_600.jpg',
    '22d822ca580d0082da43e0ac501f55ab'
  ),
  artwork(
    'Layered comic-book imagery',
    '02b09ba4-e8a9-42c2-bad7-550dcdadca47_rw_600.jpg',
    'b47de10793d6829bbd7881ed5ce28392'
  ),
  artwork(
    'Concentric webs and dimensional perspective',
    '31aab369-a951-47b1-b087-9d1341e3fcc0_rw_600.jpeg',
    '1301ba0acacc360f457482675f43e968'
  ),
];

const initialDesigns = [
  artwork(
    'Draft 1',
    'de6c7f00-acd3-4978-bcc6-d3675bfd20e1_rw_600.png',
    'e0584d6d7e1cf7b58aa021e80549902f'
  ),
  artwork(
    'Draft 2',
    '8ef443e8-8a6b-448b-91a3-30dbb19f7bf1_rw_600.png',
    '80a41ec43192f3af1282ace5d82e9283'
  ),
  artwork(
    'Draft 3',
    '9148b2a0-42f5-4844-9ea1-841223769f81_rw_600.png',
    '82c60b2c18ff98cc2ce212820c11ae33'
  ),
  artwork(
    'Draft 4',
    'ebdaa1b6-6b56-4298-b9f7-0afc4bbd52a1_rw_600.png',
    '7d88836d5ea900f30da32a9a0dd310a1'
  ),
  artwork(
    'Draft 5',
    '50efaf71-a756-4610-a86f-58a2c04728ab_rw_600.png',
    '11df878bd1b9d2cc096035a8af68bd40'
  ),
  artwork(
    'Draft 6',
    'a6520fda-5fde-488d-89a0-8ac5b9f48a5c_rw_600.png',
    '0c9278cf7445ea9a23f9df71a721542f'
  ),
];

const chosenDesigns = [
  artwork(
    'Draft 1',
    'a9bff309-9f81-4d67-92d0-96efac54018b_rw_600.png',
    'b7cb62cf53724c473c92b33da164bdc2'
  ),
  artwork(
    'Draft 2',
    '1affdcc9-b8c5-4620-8897-eed441bb91ad_rw_600.png',
    '93329e8e39287feb2212f4a565e80355'
  ),
];

const finalDesign = artwork(
  'Final poster',
  '56846cce-eaf4-4c8f-95b2-041b1a15b416_rw_1920.png',
  'fdffbab357dc69aea057a4062dbc8c24'
);

const stickers = [
  artwork(
    'Final sticker',
    '4d21e79e-c0c9-4295-aa22-a3ba6485dbc0_rw_600.png',
    'e4c666532b06a9e20f1c5ffcc39196f5'
  ),
  artwork(
    'Sticker artwork',
    '7a6c4957-ab7f-4a5d-b103-ae5d1d1f7780_rw_600.png',
    'fb5aa730287927ebaabd8c0782cb4f93'
  ),
];

const bookmarks = [
  artwork(
    'Bookmark — Front',
    '145fc8f8-2b9d-4f16-82fe-964551008eb5_rw_600.png',
    'cd00cc2f7d4505ab5db52d96f5f23fab'
  ),
  artwork(
    'Bookmark — Back',
    'c8d1087e-1b5e-4211-855e-b212b2aecd9a_rw_600.png',
    '6cb48858bc7be049d6fe76f1cb42cdc9'
  ),
  artwork(
    'Bookmarks — Front and back',
    '3a09a9d8-e8e8-4c37-b4b1-b0a4f63c2a4c_rw_600.png',
    'f15616d6a7d65e9a846d495c1050d899'
  ),
];

const penConcepts = [
  artwork(
    'Initial pen imprint with spiderweb',
    '194285a5-b4e0-49e4-b7a3-cf53e8cbf85a_rw_1200.png',
    '289b16be8b45f2e82f168836bd045d0a'
  ),
  artwork(
    'Simplified pen imprint and drawn concept',
    '489d16fc-9c34-48f8-b326-c2c46b28ba4e_rw_600.png',
    '5c86f4ce4be0e9d2ec8d367ac9f4d55e'
  ),
];

const penPhotos = [
  artwork(
    'Final pen',
    'd77ab86e-2131-4cbe-9866-f65046392c19_rw_600.jpeg',
    '6dbc3b588d56bc9c3dae90d4dcaa7218'
  ),
  artwork(
    'Pen and sticker',
    '4682eebc-af7c-43bd-bcc2-ee1f9539f559_rw_600.jpeg',
    'fa0f836c5b172862356c830122f701cc'
  ),
];

const beanies = [
  artwork(
    'Beanie and patch design',
    'b83950d8-a898-4060-bb79-1756264ab1b4_rw_600.png',
    '551dfc782af988c4b0085fa58bbab20c'
  ),
  artwork(
    'Beanie modeled — Front',
    'c52db0fd-40ca-4dce-8856-84aed51f05a1_rw_600.jpeg',
    'aa40f074f22736de99b3c8830d9200d4'
  ),
  artwork(
    'Beanie modeled — Side',
    'a82dc39d-a5a3-4e70-a1df-7b9b971c5f0c_rw_600.jpeg',
    'b474f13069ffc632a55e5bcd20345299'
  ),
];

// LATINE HERITAGE MONTH ASSETS

const latinePalette = [
  '#48327F',
  '#1E1524',
  '#E1931D',
  '#AD254C',
];

const latineFinalPoster = artwork(
  'Final poster',
  '6d741b84-c028-46d8-8962-de7697a779cf_rw_600.jpg',
  'afc67dfd1a49b07e024c8700661400e3'
);

const latineProcess = [
  artwork(
    'Rough draft',
    'd5457cd3-0bad-4792-915a-8928259fc440_rw_600.jpg',
    '3198caa734c86c032e29f1e12cf18aa5'
  ),
  artwork(
    'Procreate drawing timelapse',
    'c0911871-a66e-4c10-932b-20bb0c102894_rw_600.gif',
    'ea72df1cf46f07a7af2579a16214cbaa'
  ),
  artwork(
    'Final illustration',
    'ac52d18e-14e3-4748-8b3f-0ce08799f6af_rw_600.PNG',
    '3905978c59ec79611132a513706b7e51'
  ),
];

const latineCharacters = artwork(
  'Hand-drawn dancing couples',
  '484c9ae4-5014-4f0e-ac11-6c6a28edeee7_rw_600.PNG',
  '562dcc30608465ab51222ab98489d0c2'
);

const latineFruit = artwork(
  'Hand-drawn fruit sticker artwork',
  '6eca9171-34da-4335-9400-ee540865b514_rw_600.PNG',
  '0a034c6949bb02cf5c72a63f8be4781c'
);

// SHARED STYLES

const sectionTitle =
  'text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white';

const paragraph =
  'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const muted =
  'text-sm text-gray-500 dark:text-gray-400';

const divider =
  'border-gray-900/10 dark:border-white/10';

type ArtworkFrame =
  | 'natural'
  | 'portrait'
  | 'wide'
  | 'square'
  | 'landscape'
  | 'banner'
  | 'bookmark';

const frameRatios: Record<ArtworkFrame, string> = {
  natural: 'auto',
  portrait: '4 / 5',
  wide: '5 / 3',
  square: '1 / 1',
  landscape: '5 / 4',
  banner: '3 / 1',
  bookmark: '1 / 3',
};

const artworkStyles = `
  .mica-artwork-frame {
    position: relative;
    display: block;
    width: 100%;
    min-width: 0;
    min-height: 0;
    padding: 0;
    border: 0;
    border-radius: 0.75rem;
    background: transparent;
    overflow: hidden;
    isolation: isolate;
    cursor: zoom-in;
    text-align: left;
  }

  .mica-artwork-frame > .mica-artwork-image {
    display: block;
    width: 100%;
    height: auto;
    border-radius: inherit;
    object-fit: contain;
  }

  .mica-artwork-frame[data-fitted="true"] > .mica-artwork-image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }

  .mica-artwork-frame[data-fitted="true"][data-fit="contain"] > .mica-artwork-image {
    object-fit: contain;
  }

  .mica-artwork-caption {
    position: absolute;
    inset-inline: 0;
    bottom: 0;
    z-index: 2;
    background: rgba(0, 0, 0, 0.8);
    padding: 0.75rem;
    color: white;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
    text-align: left;
    opacity: 0;
    pointer-events: none;
    transition: opacity 200ms ease;
  }

  .mica-artwork-frame:hover .mica-artwork-caption,
  .mica-artwork-frame:focus-visible .mica-artwork-caption {
    opacity: 1;
  }

  @media (hover: none) {
    .mica-artwork-caption {
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .mica-artwork-caption {
      transition: none;
    }
  }
`;

// IMAGE COMPONENT

function ArtworkCard({
  artwork,
  frame = 'natural',
  fit = 'cover',
}: {
  artwork: Artwork;
  frame?: ArtworkFrame;
  fit?: 'cover' | 'contain';
}) {
  const fitted = frame !== 'natural';

  return (
    <figure className="min-w-0 w-full">
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label={`Enlarge ${artwork.label}`}
            data-fitted={fitted}
            data-fit={fit}
            style={{
              aspectRatio: frameRatios[frame],
            }}
            className="mica-artwork-frame focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500"
          >
            <ImageWithFallback
              src={artwork.src}
              alt={artwork.label}
              loading="lazy"
              decoding="async"
              className="mica-artwork-image"
            />

            <span className="mica-artwork-caption">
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
                className="h-full w-full object-contain"
              />
            </div>

          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </figure>
  );
}

// COLOR PALETTE COMPONENT

function Palette({ colors }: { colors: string[] }) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 gap-x-3 gap-y-4">
      {colors.map(color => (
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

// CAMPAIGN INFORMATION COMPONENT

function CampaignInfo({
  role = 'Graphic Designer',
  date,
  deliverables,
  tools,
}: {
  role?: string;
  date: string;
  deliverables: string;
  tools: string[];
}) {
  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-y ${divider}`}
    >
      <div>
        <p className={`${muted} mb-1`}>My Role</p>
        <p className="font-medium">{role}</p>
      </div>

      <div>
        <p className={`${muted} mb-1`}>Date</p>
        <p className="font-medium">{date}</p>
      </div>

      <div>
        <p className={`${muted} mb-1`}>Deliverables</p>
        <p className="font-medium">{deliverables}</p>
      </div>

      <div>
        <p className={`${muted} mb-1`}>Tools</p>
        <ProjectTools tools={tools} />
      </div>
    </div>
  );
}

// TYPOGRAPHY COMPONENT

function TypographyCard() {
  return (
    <div className="rounded-lg p-7 bg-[#E9E0F9] text-[#321657]">

      <h4 className="text-base font-semibold mb-4">
        Typography
      </h4>

      <dl className="divide-y divide-black/15">

        <div className="pb-4">
          <dt className="text-xs font-semibold uppercase tracking-wide">
            Title lettering
          </dt>

          <dd className="mt-1 text-xl md:text-2xl font-semibold leading-tight">
            Condensed display type
          </dd>

          <dd className="mt-1 text-sm opacity-80">
            Bold uppercase lettering shaped into the
            sections of the web.
          </dd>
        </div>

        <div className="pt-4">
          <dt className="text-xs font-semibold uppercase tracking-wide">
            Supporting type
          </dt>

          <dd className="mt-1 text-xl md:text-2xl font-semibold leading-tight">
            Sans-serif
          </dd>

          <dd className="mt-1 text-sm opacity-80">
            Compact event information and campaign details.
          </dd>
        </div>

      </dl>
    </div>
  );
}

// IMAGE GRID COMPONENT

function ArtworkGrid({
  items,
  columns = 'grid-cols-2 md:grid-cols-3',
  frame = 'portrait',
}: {
  items: Artwork[];
  columns?: string;
  frame?: ArtworkFrame;
}) {
  return (
    <div className={`grid ${columns} gap-4 md:gap-5 items-start`}>
      {items.map(item => (
        <ArtworkCard
          key={item.label}
          artwork={item}
          frame={frame}
        />
      ))}
    </div>
  );
}

// MAIN MICA PAGE

export function MICAPage() {
  const [activeCampaign, setActiveCampaign] = useState(
    typeof window !== 'undefined' &&
      window.location.hash === '#latine-heritage-month'
      ? 'latine-heritage-month'
      : 'multidimensional-me'
  );

  const campaigns = [
    {
      id: 'multidimensional-me',
      title: 'Multidimensional Me',
    },
    {
      id: 'latine-heritage-month',
      title: 'Latine Heritage Month',
    },
  ];

  return (
    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">

      <style>{artworkStyles}</style>

      <div className="max-w-6xl mx-auto">

        {/* BACK TO MY WORK */}

        <Link
          to="/#work"
          className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-rose-500 mb-8"
        >
          <ArrowLeft size={17} />
          Back to My Work
        </Link>

        {/* PAGE HEADER */}

        <header className="mb-12">

          <p className={`${muted} mb-3`}>
            STAMP Marketing & Communications · 2026
          </p>

          <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-4">
            MICA
          </h1>

          <p className={`${paragraph} max-w-3xl`}>
            Visual identities and promotional campaigns
            celebrating cultural heritage, identity and
            community at the University of Maryland.
          </p>

          <nav
            aria-label="MICA campaigns"
            className={`mt-7 flex flex-wrap gap-3 sm:gap-4 pb-6 border-b ${divider}`}
          >
            {campaigns.map(campaign => (
              <a
                key={campaign.id}
                href={`#${campaign.id}`}
                onClick={() =>
                  setActiveCampaign(campaign.id)
                }
                aria-current={
                  activeCampaign === campaign.id
                    ? 'location'
                    : undefined
                }
                className={`inline-flex items-center justify-center gap-2 rounded-full border border-transparent px-6 py-3 text-sm sm:text-base font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 hover:bg-gradient-to-r hover:from-rose-500 hover:to-pink-500 hover:text-white hover:shadow-lg hover:shadow-rose-500/25 ${
                  activeCampaign === campaign.id
                    ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-500/25'
                    : 'bg-white/75 dark:bg-white/10 text-gray-900 dark:text-white border-white/50 dark:border-white/10'
                }`}
              >
                {campaign.title}

                <ArrowDownRight
                  size={18}
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>

        </header>

        {/* CAMPAIGN 1 — MULTIRACIAL HERITAGE MONTH */}

        <section
          id="multidimensional-me"
          className="scroll-mt-28 space-y-9"
        >

          <div>
            <h2 className={`${sectionTitle} mb-3`}>
              Multidimensional Me
            </h2>

            <p className={`${paragraph} max-w-3xl`}>
              For Multiracial Heritage Month, I created a
              visual identity exploring the many dimensions
              of identity and how our backgrounds, cultures
              and experiences intersect.
            </p>
          </div>

          <CampaignInfo
            date="March 2026"
            deliverables="Print posters, digital signage, social media, event calendar & merchandise"
            tools={mhmTools}
          />

          {/* FINAL DESIGN */}

          <section className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-7 md:gap-12 items-start">

            <ArtworkCard artwork={finalDesign} />

            <div className="lg:pt-3">

              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
                Final design
              </h3>

              <p className={paragraph}>
                Inspired by interconnected webs and
                Spider-Verse visuals, I hand-drew the
                spiderweb and combined it with glitch
                textures, vibrant colors and bold typography.
                The web becomes a metaphor for the many
                parts of a person's identity coming together.
              </p>

              <h4 className="text-base font-semibold mt-7 mb-3">
                Deliverables
              </h4>

              <ul className="list-disc space-y-2 pl-5 text-sm md:text-base leading-relaxed text-gray-700 dark:text-gray-300">
                <li>
                  21 × 26 in. standard posters, printed (×2)
                </li>
                <li>27 × 42 in. Hoff poster</li>
                <li>58 × 42 in. Deep Display poster</li>
                <li>1920 × 1080 px Axis TV digital image</li>
                <li>1080 × 1350 px Instagram image</li>
                <li>1300 × 780 px TerpLink event image</li>
                <li>
                  1200 × 675 px Twitter/X &amp; Keep Connected image
                </li>
                <li>1080 × 1920 px Instagram Story</li>
                <li>1980 × 1200 px UMD calendar image</li>
                <li>
                  1080 × 1080 px Upcoming Events page image
                </li>
                <li>Calendar of events</li>
                <li>
                  Merchandise — stickers, beanie, pen &amp; bookmark
                </li>
              </ul>

            </div>
          </section>

          {/* VISUAL IDENTITY */}

          <section>
            <h3 className="text-2xl font-semibold mb-5">
              Visual identity
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">

              <TypographyCard />

              <div>
                <h4 className="text-base font-semibold mb-3">
                  Color palette
                </h4>

                <Palette colors={mhmPalette} />
              </div>

            </div>
          </section>

          {/* MOOD BOARDS */}

          <section
            className={`border-t ${divider} pt-10 md:pt-14 space-y-7`}
          >

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3">
                Client mood board
              </h3>

              <p className={`${paragraph} max-w-3xl`}>
                MICA's brief explored intersectionality
                through spiderwebs, kaleidoscopic patterns,
                space and retro imagery. The different
                colors and interconnected strands represented
                the many dimensions of an individual's identity.
              </p>
            </div>

            <ArtworkGrid
              items={clientMoodboard}
              columns="grid-cols-1 md:grid-cols-2"
              frame="wide"
            />

            <div>
              <h3 className="text-2xl font-semibold mb-3">
                My mood board
              </h3>

              <p className={`${paragraph} max-w-3xl`}>
                I looked to the Spider-Verse films for
                visual inspiration, especially their halftone
                textures, intense colors, fractured
                compositions and sense of movement.
              </p>
            </div>

            <ArtworkGrid
              items={designerMoodboard}
              columns="grid-cols-2 md:grid-cols-5"
              frame="portrait"
            />

          </section>

          {/* DESIGN EXPLORATIONS */}

          <section
            className={`border-t ${divider} pt-10 md:pt-14 space-y-7`}
          >

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3">
                Initial design explorations
              </h3>

              <p className={`${paragraph} max-w-3xl`}>
                I explored several ways to express the
                theme, from orbiting spiders and dimensional
                wireframes to glitch portals and geometric
                portraits. Each direction played with a
                different visual interpretation of identity.
              </p>
            </div>

            <ArtworkGrid items={initialDesigns} />

            <div>
              <h3 className="text-2xl font-semibold mb-3">
                Chosen design explorations
              </h3>

              <p className={`${paragraph} max-w-3xl`}>
                The selected direction placed the lettering
                inside the hand-drawn web itself. I refined
                how the text followed the web's shapes and
                how the layered textures and colors worked
                together.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">
              {chosenDesigns.map(item => (
                <ArtworkCard
                  key={item.label}
                  artwork={item}
                  frame="portrait"
                />
              ))}
            </div>

          </section>

          {/* MERCHANDISE */}

          <section
            className={`border-t ${divider} pt-10 md:pt-14 space-y-9`}
          >

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3">
                Merchandise
              </h3>

              <p className={`${paragraph} max-w-3xl`}>
                I adapted the campaign identity across
                different products, adjusting the artwork
                to fit each format and its production
                constraints.
              </p>
            </div>

            {/* STICKER */}

            <section>

              <h4 className="text-xl font-semibold mb-3">
                Sticker
              </h4>

              <ArtworkGrid
                items={stickers}
                columns="grid-cols-1 sm:grid-cols-2"
                frame="landscape"
              />

            </section>

            {/* BOOKMARK */}

            <section>

              <h4 className="text-xl font-semibold mb-3">
                Bookmark
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 items-center">

                <div className="mx-auto grid w-full max-w-sm grid-cols-2 gap-4 items-start">

                  {bookmarks
                    .slice(0, 2)
                    .map((item, index) => (
                      <div
                        key={item.label}
                        className="min-w-0"
                      >

                        <ArtworkCard artwork={item} />

                        <p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-400">
                          {index === 0 ? 'Front' : 'Back'}
                        </p>

                      </div>
                    ))}

                </div>

                <ArtworkCard artwork={bookmarks[2]} />

              </div>
            </section>

            {/* PEN */}

            <section>

              <h4 className="text-xl font-semibold mb-3">
                Pen
              </h4>

              <p className={`${paragraph} max-w-3xl mb-4`}>
                The first imprint included a detailed
                spiderweb, but it was too complex for the
                pen's small printing area. I removed the
                web and kept the MHM '26 lettering, making
                the design simpler and more readable at
                the final size.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 items-center">
                {penConcepts.map(item => (
                  <ArtworkCard
                    key={item.label}
                    artwork={item}
                    frame="banner"
                    fit="contain"
                  />
                ))}
              </div>

              <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 items-center">

                {penPhotos.map((item, index) => (
                  <div
                    key={item.label}
                    className="w-full flex items-center justify-center"
                    style={{
                      aspectRatio: '1 / 1',
                    }}
                  >

                    <div
                      style={{
                        width:
                          index === 0 ? '100%' : '75%',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        clipPath: 'inset(0 round 12px)',
                      }}
                    >

                      <ArtworkCard artwork={item} />

                    </div>
                  </div>
                ))}

              </div>
            </section>

            {/* BEANIE */}

            <section>

              <h4 className="text-xl font-semibold mb-3">
                Beanie
              </h4>

              <p className={`${paragraph} max-w-3xl mb-4`}>
                For the beanie, the web and lettering
                were adapted into a small patch, rather
                than reproducing the full colorful poster.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5 items-center">

                {beanies.map((item, index) => (
                  <ArtworkCard
                    key={item.label}
                    artwork={item}
                    frame="portrait"
                    fit={
                      index === 0 ? 'contain' : 'cover'
                    }
                  />
                ))}

              </div>
            </section>

          </section>
        </section>

        {/* CAMPAIGN 2 — LATINE HERITAGE MONTH */}

        <section
          id="latine-heritage-month"
          className={`mt-20 md:mt-24 pt-12 scroll-mt-28 space-y-9 border-t ${divider}`}
        >

          {/* CAMPAIGN OVERVIEW */}

          <div>

            <h2 className={`${sectionTitle} mb-3`}>
              Latine Heritage Month
            </h2>

            <p className="text-base font-medium text-gray-600 dark:text-gray-400 mb-3">
              Coalition of Latine Orgs
            </p>

            <p className={`${paragraph} max-w-3xl`}>
              When MICA no longer had funding to support
              the Coalition of Latine Orgs' campaign,
              I volunteered my time to design the visual
              identity for Latine Heritage Month. I wanted
              to give back to the community and create
              something that celebrated the diversity
              of Latine identities.
            </p>

          </div>

          <CampaignInfo
            role="Volunteer Graphic Designer"
            date="September–October 2026"
            deliverables="Poster design, digital signage, stickers & social media"
            tools={[
              'Adobe Illustrator',
              'Procreate',
            ]}
          />

          {/* FINAL DESIGN */}

          <section className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-7 md:gap-12 items-start">

            <ArtworkCard artwork={latineFinalPoster} />

            <div className="lg:pt-3">

              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
                Final design
              </h3>

              {/* BILINGUAL CAMPAIGN THEME */}

              <h4 className="text-base font-semibold mb-2">
                The theme
              </h4>

              <blockquote className="border-l-4 border-[#E1931D] pl-4 mb-5">

                <p className="text-lg md:text-xl font-semibold leading-snug">
                  “We are the fruit of our roots, made in Latin America.”
                </p>

                <p
                  lang="es"
                  className="mt-2 text-sm md:text-base italic text-gray-600 dark:text-gray-300"
                >
                  “Somos el fruto de nuestras raíces,
                  hecho en Latinoamérica.”
                </p>

              </blockquote>

              {/* DESIGN APPROACH */}

              <p className={paragraph}>
                The client wanted a hand-drawn illustration
                of people dancing. I brought the theme to
                life through a lively community scene,
                illustrating the artwork by hand in Procreate
                and refining the poster in Illustrator through
                several rounds of client feedback. I framed
                the illustration with a traditional lace
                border to bring the composition together
                and connect it to the campaign's cultural roots.
              </p>

              {/* DELIVERABLES */}

              <h4 className="text-base font-semibold mt-7 mb-3">
                Deliverables
              </h4>

              <ul className="list-disc space-y-2 pl-5 text-sm md:text-base leading-relaxed text-gray-700 dark:text-gray-300">

                <li>Original hand-drawn illustration</li>

                <li>Poster design and digital signage</li>

                <li>Social media assets</li>

                <li>Fruit sticker designs</li>

              </ul>

              {/* COLOR PALETTE */}

              <h4 className="text-base font-semibold mt-7 mb-3">
                Color palette
              </h4>

              <Palette colors={latinePalette} />

            </div>

          </section>

          {/* ILLUSTRATION PROCESS */}

          <section
            className={`border-t ${divider} pt-10 md:pt-14 space-y-7`}
          >

            <div>

              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3">
                Illustration process
              </h3>

              <p className={`${paragraph} max-w-3xl`}>
                I started with a rough sketch, then
                developed the characters, colors and
                details in Procreate. The timelapse
                shows how the illustration came together,
                from the initial composition to the
                finished artwork.
              </p>

            </div>

            {/* ROUGH DRAFT, TIMELAPSE AND FINAL DRAWING */}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5 items-start">

              {latineProcess.map(item => (
                <ArtworkCard
                  key={item.label}
                  artwork={item}
                  frame="portrait"
                  fit="contain"
                />
              ))}

            </div>

          </section>

          {/* REPRESENTATION AND CLIENT FEEDBACK */}

          <section
            className={`border-t ${divider} pt-10 md:pt-14 space-y-7`}
          >

            <div>

              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3">
                Representation and client feedback
              </h3>

              <p className={`${paragraph} max-w-3xl`}>
                One day before the event, after the
                artwork was already completed, the
                client asked for greater diversity in
                the characters. I adjusted skin tones
                and reworked one of the dancing couples
                to depict two men. Making those changes
                to a finished illustration on such a
                short timeline was challenging, but I
                adapted quickly and delivered the revised
                design on time.
              </p>

            </div>

            {/* CHARACTER AND FRUIT ILLUSTRATIONS */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 items-start">

              <div>

                <h4 className="text-xl font-semibold mb-3">
                  Character details
                </h4>

                <ArtworkCard
                  artwork={latineCharacters}
                  frame="landscape"
                  fit="contain"
                />

              </div>

              <div>

                <h4 className="text-xl font-semibold mb-3">
                  Fruit sticker designs
                </h4>

                <ArtworkCard
                  artwork={latineFruit}
                  frame="landscape"
                  fit="contain"
                />

              </div>

            </div>

            <p className={`${paragraph} max-w-3xl`}>
              I also hand-drew individual fruits for
              the stickers, extending the “fruit of
              our roots” theme beyond the poster
              into smaller, collectible designs.
            </p>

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