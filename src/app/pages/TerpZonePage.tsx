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

/* GOT SOCKS? — CAMPAIGN ASSETS */

const moodboard = [
  artwork('Mood board — Reference 1',
    'c175e6ec-fcfe-4f49-a7d5-8a6a01776512_rw_600.jpg', 'd2a7593e1232f397170b00091513770c'),
  artwork('Mood board — Reference 2',
    'ffb812a6-6372-4a05-9761-60342e4be1ce_rw_600.jpg', 'f96d937846378bdaac60bc3f1b3f8db7'),
  artwork('Mood board — Reference 3',
    'e7439a0c-4b9e-461c-a399-9a16bb820f86_rw_600.jpg', '129b4313328ddf9aa43dd4722ea3926d'),
  artwork('Mood board — Reference 4',
    '33ba06ed-ca8f-49e2-b39a-0a68779d7c58_rw_600.jpg', '4c4408139b5459f17251fa8463c0c0ca'),
];

const photoshoot = [
  {
    raw: artwork('Raw photo 1',
      '1e1ff69e-7c46-43e2-8d13-fc4f71bd346d_rw_600.png', 'f17751e69baab35f164241360d030882'),
    edited: artwork('Photoshop edit 1',
      'd33d099d-799f-4313-91b8-9f9b765d441b_rw_600.png', '322b265e9b865f4b8d456196522d4837'),
  },
  {
    raw: artwork('Raw photo 2',
      '5698f138-0648-42a3-9b8b-deab1d6073ef_rw_600.png', '0a88d44c1027824cb9d522c6b07217ad'),
    edited: artwork('Photoshop edit 2',
      'db565579-9ff8-49d9-a8e6-f4d2457c2e8a_rw_600.png', '0b00bee15bccd3becf173fa7f2620ac7'),
  },
];

const drafts = [
  artwork('Draft 1',
    '2c8a85b8-9cc0-4405-94d8-1a7def303f30_rw_600.png', '36b6023a26b501e23ba0c9f7490ef1c3'),
  artwork('Draft 2',
    '097b0522-cff9-41fc-ad5f-29955697b985_rw_600.png', '31d4cedeac22fa6966da19ec38ce117a'),
];

const finalDesign = artwork('Final Got Socks? poster',
  'b481f433-c4c8-4a6d-9f80-3cb8ef33949d_rw_600.jpg', '66fb8561ed8de4e613b7b86f7882106b');

const presentations = [
  artwork('Campaign presentation 1',
    '8d6acf3f-66fc-4f27-a53e-1f40534b111e_rw_600.jpeg', '861d1fb8440284b8fabbc25109830fd1'),
  artwork('Campaign presentation 2',
    '676b27a7-3591-4eea-bd6f-a63b4d89f6bf_rw_600.jpeg', '310d714420ff225dcd92fd5492deb466'),
  artwork('Campaign presentation 3',
    '7ca147fe-9f1f-4dd0-a606-d9641f54d982_rw_600.jpeg', 'dc7dc10bd89097358b01ea092a3406d2'),
];

/* FC24 TOURNAMENT — NOVEMBER 2025 */

const fc24Original = artwork(
  'Previous design — not my work',
  'ba669359-6443-4139-aa50-b02e29491190_rw_600.png',
  '576f6c73c8d6271670bb11f49c3c1f8e'
);

const fc24Final = artwork(
  'Square & vertical design',
  'ae67a14b-139d-404f-a217-b0b6ccf5deef_rw_600.jpg',
  'ccf925357ce0842e5765f5f9e55a6a26'
);

const fc24Presentation = artwork(
  'Horizontal design',
  'c303efda-a49c-41ac-84d5-000a6c83edd1_rw_1200.jpg',
  '1f8d991c7b52ed975d88123dc7406e33'
);

type Typeface = {
  role: string;
  name: string;
  usage: string;
};

const socksTypefaces: Typeface[] = [
  { role: 'Title font', name: 'Phenix American', usage: 'Condensed headline lettering inspired by the Got Milk? campaign.' },
  { role: 'Supporting typography', name: 'Bold sans-serif', usage: 'Promotional callouts and event details.' },
];

const fc24Typefaces: Typeface[] = [
  { role: 'Campaign font', name: 'Cruyff Sans', usage: 'Typography drawn from the EA SPORTS FC24 visual identity.' },
  { role: 'Supporting typography', name: 'Condensed sans-serif', usage: 'Uppercase event titles and dates.' },
];

// Approximate visual colors from the campaign artwork.
const socksPalette = ['#B7191C', '#E12624', '#FFD52A', '#161212', '#FFFFFF'];
const fc24Palette = ['#081422', '#73171D', '#C5242D', '#E6AD25', '#F5F5F3', '#66B1E4', '#173729'];

const sectionTitle = 'text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white';
const paragraph = 'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';
const muted = 'text-sm text-gray-500 dark:text-gray-400';
const divider = 'border-gray-900/10 dark:border-white/10';

type Frame = 'natural' | 'portrait' | 'landscape' | 'photo-portrait' | 'wide';

const frameRatios = {
  portrait: 4 / 5,
  landscape: 4 / 3,
  'photo-portrait': 3 / 4,
  wide: 16 / 9,
} as const;

const artworkRadius = 12;

/* ARTWORK CARDS — Same hover and lightbox as Studio A and MICA */

function ArtworkCard({
  artwork,
  frame = 'natural',
  fit = 'contain',
  onImageRatio,
}: {
  artwork: Artwork;
  frame?: Frame;
  fit?: 'cover' | 'contain';
  onImageRatio?: (ratio: number) => void;
}) {
  const [imageRatio, setImageRatio] = useState<number | null>(null);
  const frameRatio = frame === 'natural' ? null : frameRatios[frame];
  const fitted = frameRatio !== null;
  const contain = fitted && fit === 'contain' && imageRatio !== null;

  // Match the clickable frame to the actual visible image inside
  // a same-sized gallery cell, without cropping the photograph.
  const width = contain
    ? Math.min(1, imageRatio / frameRatio) * 100
    : 100;
  const height = contain
    ? Math.min(1, frameRatio / imageRatio) * 100
    : 100;

  return (
    <figure
      className="relative min-w-0 w-full"
      style={fitted ? { aspectRatio: frameRatio } : undefined}
    >
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label={`Enlarge ${artwork.label}`}
            className="group block cursor-zoom-in overflow-hidden rounded-xl bg-transparent text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500"
            style={{
              position: fitted ? 'absolute' : 'relative',
              width: `${width}%`,
              height: fitted ? `${height}%` : 'auto',
              left: fitted ? '50%' : undefined,
              top: fitted ? '50%' : undefined,
              transform: fitted ? 'translate(-50%, -50%)' : undefined,
              borderRadius: artworkRadius,
              overflow: 'hidden',
            }}
          >
            <ImageWithFallback
              src={artwork.src}
              alt={artwork.label}
              loading="lazy"
              decoding="async"
              className={fitted
                ? `absolute inset-0 block w-full h-full ${fit === 'cover' ? 'object-cover' : 'object-contain'}`
                : 'block w-full h-auto object-contain'}
              onLoad={event => {
                const { naturalWidth, naturalHeight } = event.currentTarget;
                if (naturalWidth && naturalHeight) {
                  const ratio = naturalWidth / naturalHeight;
                  setImageRatio(ratio);
                  onImageRatio?.(ratio);
                }
              }}
              style={{ borderRadius: artworkRadius }}
            />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-black/80 px-3 py-3 text-sm font-medium text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity duration-200">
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
                Enlarged artwork. Press Escape or the close button to return.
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
                decoding="async"
                className="block max-h-full max-w-full h-auto w-auto object-contain rounded-xl"
                style={{ borderRadius: artworkRadius }}
              />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </figure>
  );
}

/* PHOTO COMPARISONS */

function PhotoPair({
  raw,
  edited,
  initialRatios,
}: {
  raw: Artwork;
  edited: Artwork;
  initialRatios: [number, number];
}) {
  const [rawRatio, setRawRatio] = useState(initialRatios[0]);
  const [editedRatio, setEditedRatio] = useState(initialRatios[1]);

  // Allocate widths by the actual photo proportions so both photos
  // have the same height, with only a small gap between them.
  const maxWidth = (rawRatio + editedRatio) * 420 + 20;

  return (
    <div
      className="mx-auto grid w-full items-start"
      style={{
        maxWidth,
        gridTemplateColumns: `minmax(0, ${rawRatio}fr) minmax(0, ${editedRatio}fr)`,
        gap: 20,
      }}
    >
      <ArtworkCard artwork={raw} onImageRatio={setRawRatio} />
      <ArtworkCard artwork={edited} onImageRatio={setEditedRatio} />
    </div>
  );
}

/* VISUAL IDENTITY — Same layout as Studio A */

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

function TypographyCard({
  fonts,
  theme,
}: {
  fonts: Typeface[];
  theme: 'socks' | 'fc24';
}) {
  return (
    <div className={theme === 'socks'
      ? 'rounded-lg p-7 bg-[#FBE5A6] text-[#4B0E0E]'
      : 'rounded-lg p-7 bg-[#081422] text-[#F5F5F3]'}>
      <h4 className="text-base font-semibold mb-4">Typography</h4>
      <dl className={theme === 'socks' ? 'divide-y divide-black/15' : 'divide-y divide-white/20'}>
        {fonts.map(font => (
          <div key={font.role} className="py-4 first:pt-0 last:pb-0">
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

function VisualIdentity({
  fonts,
  colors,
  theme,
}: {
  fonts: Typeface[];
  colors: string[];
  theme: 'socks' | 'fc24';
}) {
  return (
    <section>
      <h3 className="text-2xl font-semibold mb-5">Visual identity</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TypographyCard fonts={fonts} theme={theme} />
        <div>
          <h4 className="text-base font-semibold mb-3">Color palette</h4>
          <Palette colors={colors} />
        </div>
      </div>
    </section>
  );
}

/* CAMPAIGN DETAILS */

function CampaignInfo({
  role = 'Graphic Designer',
  date,
  due,
  deliverables,
  tools,
  pinterest = false,
}: {
  role?: string;
  date: string;
  due?: string;
  deliverables: string;
  tools: string[];
  pinterest?: boolean;
}) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-y ${divider}`}>
      <div>
        <p className={`${muted} mb-1`}>My Role</p>
        <p className="font-medium">{role}</p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Date</p>
        <p className="font-medium">{date}</p>
        {due && (
          <p className="text-sm text-gray-500 dark:text-gray-400">Due {due}</p>
        )}
      </div>
      <div>
        <p className={`${muted} mb-1`}>Deliverables</p>
        <p className="font-medium">{deliverables}</p>
      </div>
      <div>
        <p className={`${muted} mb-1`}>Tools</p>

        {pinterest ? (
          <div className="flex items-center gap-3">
            {/* ProjectTools uses flex-1 with a 38px maximum. Give
                the two Adobe icons their full 38px slots plus gap. */}
            <div style={{ width: 88, flex: '0 0 88px' }}>
              <ProjectTools tools={tools} />
            </div>

            <div
              tabIndex={0}
              aria-label="Pinterest"
              className="group relative shrink-0 flex items-center justify-center rounded-md cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-500"
              style={{ width: 38, height: 38 }}
            >
              <img
                src="https://api.iconify.design/logos/pinterest.svg"
                alt=""
                width={38}
                height={38}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-110 group-focus-visible:scale-110"
              />

              <div aria-hidden="true" className="absolute top-full left-1/2 -translate-x-1/2 mt-3 z-50 px-3 py-1.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-medium whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-visible:opacity-100 group-focus-visible:visible transition-all duration-200 pointer-events-none">
                Pinterest
              </div>
            </div>
          </div>
        ) : (
          <ProjectTools tools={tools} />
        )}
      </div>
    </div>
  );
}

function GotSocksCampaign() {
  return (
    <section id="got-socks" className="scroll-mt-28 space-y-9">
      <div>
        <h2 className={`${sectionTitle} mb-3`}>Got Socks?</h2>
        <p className={`${paragraph} max-w-3xl`}>
          TerpZone needed a playful campaign for its new free bowling promotion.
          I organized a product photoshoot at the bowling alley to showcase its
          branded socks and encourage students to participate.
        </p>
      </div>

      <CampaignInfo
        role="Graphic Designer & Photographer"
        date="December 2026"
        due="February 2027"
        deliverables="Photography, print posters, digital signage & foam board display"
        tools={['Adobe Photoshop', 'Adobe Illustrator']}
        pinterest
      />

      <VisualIdentity
        fonts={socksTypefaces}
        colors={socksPalette}
        theme="socks"
      />

      {/* VISUAL RESEARCH */}

      <section>
        <h3 className="text-2xl font-semibold mb-3">Mood board</h3>
        <p className={`${paragraph} max-w-3xl mb-5`}>
          Before the photoshoot, I gathered Pinterest references for playful
          product photography and composition within TerpZone's brand.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {moodboard.map(item => (
            <ArtworkCard key={item.src} artwork={item} frame="portrait" fit="cover" />
          ))}
        </div>
      </section>

      {/* ORIGINAL PHOTOGRAPHY & RETOUCHING */}

      <section className={`border-t ${divider} pt-10 md:pt-14`}>
        <h3 className="text-2xl font-semibold mb-3">Photography & editing</h3>
        <p className={`${paragraph} max-w-3xl mb-6`}>
          I edited the photographs in Photoshop, adjusting the framing, color
          and lighting before incorporating them into the poster designs.
        </p>

        <div className="space-y-5 md:space-y-6">
          {photoshoot.map((pair, index) => (
            <PhotoPair
              key={pair.raw.src}
              raw={pair.raw}
              edited={pair.edited}
              initialRatios={index === 0 ? [3 / 4, 4 / 3] : [4 / 3, 4 / 3]}
            />
          ))}
        </div>
      </section>

      {/* DESIGN EXPLORATIONS */}

      <section className={`border-t ${divider} pt-10 md:pt-14`}>
        <h3 className="text-2xl font-semibold mb-5">Design explorations</h3>
        <div className="grid grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">
          {drafts.map(item => (
            <ArtworkCard key={item.src} artwork={item} frame="portrait" />
          ))}
        </div>
      </section>

      {/* CLIENT-SELECTED FINAL DESIGN */}

      <section className={`border-t ${divider} pt-10 md:pt-14`}>
        <h3 className="text-2xl font-semibold mb-5">Final design</h3>
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-7 md:gap-12 items-start">
          <ArtworkCard artwork={finalDesign} />

          <div className="lg:pt-3">
            <h4 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
              Design approach
            </h4>
            <p className={paragraph}>
              Inspired by the Got Milk? campaigns, I used Phenix American
              for the Got Socks? headline and paired it with original photography
              and the socks' red, yellow and black colors. I kept the free bowling
              offer prominent so the poster would stand out at the Second Look Fair
              and campus tabling events.
            </p>
            <h4 className="mt-7 mb-3 text-base font-semibold">Deliverables</h4>
            <ul className="list-disc space-y-2 pl-5 text-sm md:text-base leading-relaxed text-gray-700 dark:text-gray-300">
              <li>Original product photography</li>
              <li>Photoshop-edited photographs</li>
              <li>Print posters with event QR code</li>
              <li>Digital signage</li>
              <li>Foam board display for campus tabling</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CAMPAIGN APPLICATIONS */}

      <section>
        <h3 className="text-2xl font-semibold mb-5">Campaign in context</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
          {presentations.map(item => (
            <ArtworkCard key={item.src} artwork={item} frame="photo-portrait" fit="cover" />
          ))}
        </div>
      </section>
    </section>
  );
}

/* CAMPAIGN 2 — FC24 TOURNAMENT */

function FC24Campaign() {
  return (
    <section
      id="fc24-tournament"
      className={`mt-20 md:mt-24 pt-12 scroll-mt-28 space-y-9 border-t ${divider}`}
    >
      <div>
        <h2 className={`${sectionTitle} mb-3`}>FC24 Tournament</h2>
        <p className={`${paragraph} max-w-3xl`}>
          The client asked me to refresh an existing FC24 tournament campaign
          with a more engaging, game-focused visual identity.
        </p>
      </div>

      <CampaignInfo
        date="November 2025"
        tools={['Adobe Illustrator']}
        deliverables="Print posters, digital signage & social media"
      />

      <VisualIdentity
        fonts={fc24Typefaces}
        colors={fc24Palette}
        theme="fc24"
      />

      <section>
        <h3 className="text-2xl font-semibold mb-5">Before & after</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          <div className="min-w-0">
            <p className="mb-3 text-sm font-medium text-gray-600 dark:text-gray-400">
              Previous design (not my work)
            </p>
            <ArtworkCard artwork={fc24Original} frame="wide" />
          </div>

          <div className="min-w-0">
            <p className="mb-3 text-sm font-medium text-gray-600 dark:text-gray-400">
              My redesign
            </p>
            <ArtworkCard artwork={fc24Presentation} frame="wide" />
          </div>
        </div>
      </section>

      <section className={`border-t ${divider} pt-10 md:pt-14`}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 md:gap-12 items-center">
          <div className="w-full max-w-md mx-auto">
            <ArtworkCard artwork={fc24Final} />
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
              Design approach
            </h3>

            <p className={`${paragraph} mb-4`}>
              I researched FC24's visual identity and used its Cruyff Sans font
              to develop two design directions that felt more like gaming
              graphics than traditional event flyers.
            </p>
            <p className={paragraph}>
              The client liked both designs and chose the red-and-black version
              for horizontal deliverables, and the second version for Instagram,
              social media and vertical print posters.
            </p>

            <h4 className="mt-7 mb-3 text-base font-semibold">Deliverables</h4>
            <ul className="list-disc space-y-2 pl-5 text-sm md:text-base leading-relaxed text-gray-700 dark:text-gray-300">
              <li>Print posters</li>
              <li>Digital signage</li>
              <li>Social media assets</li>
            </ul>
          </div>
        </div>
      </section>
    </section>
  );
}

/* TERPZONE PROJECT PAGE */

const campaigns = [
  { id: 'got-socks', title: 'Got Socks?' },
  { id: 'fc24-tournament', title: 'FC24 Tournament' },
];

export function TerpZonePage() {
  const [activeCampaign, setActiveCampaign] = useState(
    typeof window !== 'undefined' && window.location.hash === '#fc24-tournament'
      ? 'fc24-tournament'
      : 'got-socks'
  );

  return (
    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-rose-500 mb-8"
        >
          <ArrowLeft size={17} /> Back to My Work
        </Link>

        <header className="mb-12">
          <p className={`${muted} mb-3`}>STAMP Marketing & Communications · 2025–2026</p>
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-4">
            TerpZone
          </h1>
          <p className={`${paragraph} max-w-3xl`}>
            Photography, visual identities and promotional campaigns for TerpZone,
            the University of Maryland's recreation space at STAMP for bowling,
            billiards and video games.
          </p>
          <nav
            aria-label="TerpZone campaigns"
            className={`mt-7 flex flex-wrap gap-3 sm:gap-4 pb-6 border-b ${divider}`}
          >
            {campaigns.map(campaign => (
              <a
                key={campaign.id}
                href={`#${campaign.id}`}
                onClick={() => setActiveCampaign(campaign.id)}
                aria-current={activeCampaign === campaign.id ? 'location' : undefined}
                className={`inline-flex items-center justify-center gap-2 rounded-full border border-transparent px-6 py-3 text-sm sm:text-base font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 hover:bg-gradient-to-r hover:from-rose-500 hover:to-pink-500 hover:text-white hover:shadow-lg hover:shadow-rose-500/25 ${activeCampaign === campaign.id
                  ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-500/25'
                  : 'bg-white/75 dark:bg-white/10 text-gray-900 dark:text-white border-white/50 dark:border-white/10'}`}
              >
                {campaign.title}
                <ArrowDownRight size={18} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </header>

        <GotSocksCampaign />

        <FC24Campaign />

        <div className={`mt-16 pt-8 border-t ${divider}`}>
          <ProjectNavigation />
        </div>
      </div>
    </main>
  );
}