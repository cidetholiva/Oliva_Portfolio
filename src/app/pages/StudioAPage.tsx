import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowLeft, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { ProjectTools } from '../components/ProjectTools';
import { ProjectNavigation } from '../components/ProjectNavigation';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const cdn =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/';

const asset = (file: string, hash: string) => `${cdn}${file}?h=${hash}`;

type Artwork = {
  label: string;
  src: string;
  landscape?: boolean;
  tint?: string;
};

type Typeface = {
  role: string;
  name: string;
  usage: string;
};

type EventDesign = {
  id: string;
  title: string;
  description: string;
  colors: string[];
  preview: string;
  final: Artwork[];
  drafts: Artwork[];
};

// Ziclets Medium is confirmed; other names are visual matches.
const hensonTypefaces: Typeface[] = [
  { role: 'Title font', name: 'Ziclets Medium', usage: 'Rounded campaign wordmark and event titles' },
  { role: 'Paragraph font', name: 'Interstate Condensed Regular', usage: 'Dates, schedules and event details' },
  { role: 'Condensed headline', name: 'Anton', usage: 'Cookies & Selfies event headline' },
];

const summerTypefaces: Typeface[] = [
  { role: 'Title font', name: 'Interstate Bold', usage: 'Bold uppercase workshop headlines' },
  { role: 'Paragraph font', name: 'Interstate Condensed Regular', usage: 'Dates, locations and workshop information' },
];

const hensonPalette = [
  '#84BF05', '#475A1F', '#1A2212', '#279C07',
  '#F23E00', '#E90104', '#EBC007', '#F1A001',
];

const summerPalette = [
  '#ACD602', '#FEBA04', '#D8D0B9', '#869166', '#D0E267',
  '#BE599F', '#F98F03', '#67CDB8', '#EB1F29', '#045656',
];

const hensonDesigns: EventDesign[] = [
  {
    id: 'mural',
    title: 'Henson Week Mural',
    description:
      'The mural artwork was my starting point for the entire campaign. I used its layered shapes, playful lettering and green palette to develop a visual identity that could carry across the other events.',
    colors: hensonPalette,
    preview: asset('552fc11d-ad6a-4ad3-b3cf-50a03311f833_rw_600.png', '74d049bc34de357137659480a71651c2'),
    final: [
      { label: 'Final poster', src: asset('1c402c57-e53e-4bb7-b814-d139a0a9af74_rw_600.jpg', '071b19f02a70d19281c18ce9097b5c08'), tint: '#84BF05' },
      { label: 'Digital signage', src: asset('b94c8779-6a82-481d-9b6e-14614ade7719_rw_1920.png', '358d83342e51b8eb2cf7c1120a371ff4'), landscape: true, tint: '#279C07' },
    ],
    drafts: [
      { label: 'Mural reference', src: asset('d5b66ef4-771c-485e-92d0-03ded9b4b4ac_rw_600.png', 'b7e6d44632af04dd726f441251da853a'), tint: '#E8E4CE' },
      { label: 'Draft 1', src: asset('1850352e-8ec1-457f-9b14-80bccb8a3ec8_rw_600.png', 'd81dfbbbfb55a0d49dd4cd1c6dc5f259'), tint: '#475A1F' },
      { label: 'Draft 2', src: asset('5155eb29-0915-4a9d-94e0-b8b8788bfaae_rw_600.png', 'b1826bc6d79c29c0613f7d271ce5610f'), tint: '#84BF05' },
      { label: 'Draft 3', src: asset('a178378b-41ce-446c-a799-165bd7a85d64_rw_600.png', '1682831f91e9c3a1141b3dded4752d86'), tint: '#279C07' },
    ],
  },
  {
    id: 'calendar',
    title: 'Henson Week Calendar',
    description:
      'I carried the green background and rounded typography into the full event calendar, using a clear text hierarchy to organize the schedule. Because of copyright restrictions, I had to use imagery of the campus statue throughout the campaign. To give the calendar its own personality without repeating the same photograph, I hand-drew my own version of the statue.',
    colors: ['#74A008', '#021600', '#496414', '#A5C745'],
    preview: asset('8cd9fe32-972c-404c-90e6-a782bc16efd6_rw_600.png', '3f2388d2837b937ffb9f0233a2a159cc'),
    final: [
      { label: 'Final event calendar', src: asset('abcdcb5d-8bfb-4b16-bd7f-f9c98cf808a2_rw_600.jpg', 'd2d8cbd54045312b93ce3e6dab51e73d'), tint: '#74A008' },
    ],
    drafts: [
      { label: 'Draft 1', src: asset('9037ec9d-97e1-455e-910b-c01b7c93d3c6_rw_600.jpg', 'ab742f5a14b298c90b96a23a73347696'), tint: '#A5C745' },
      { label: 'Draft 2', src: asset('200c899d-ed2d-46e7-b928-ceef7cdc69c8_rw_600.png', '2889df391ac91e5485ddeee6f48aeb0c'), tint: '#496414' },
      { label: 'Draft 3', src: asset('7cd35846-e651-4269-9fda-c8661a8ed5c7_rw_600.png', '6c05684af7ba57e3825b87642660cdc6'), tint: '#74A008' },
      { label: 'Original drawing', src: asset('ee8712ad-e051-4108-be26-a58140c6fe7a_rw_600.png', 'dda2af7af075192dc2f0130d1e4af891'), tint: '#D8D0B9' },
    ],
  },
  {
    id: 'terp-quest',
    title: 'The Great Terp Quest',
    description:
      'I adapted the Henson Week identity to Terps After Dark’s galaxy-inspired branding. Purple, pink and yellow accents, along with birthday-themed illustrations, gave the event its own personality.',
    colors: ['#611E59', '#122606', '#91CA1F', '#50882D', '#F5B004'],
    preview: asset('a8bec8d8-e4c4-45dc-b677-a98929b68ff3_rw_600.png', '88675d6e8a73d1e47feb69d0a8c5a044'),
    final: [
      { label: 'Final poster', src: asset('c3ee9384-da5d-4a45-9f70-b8b9b985c724_rw_600.jpg', 'f6ef1ed2663a7926adc80c05670feda6'), tint: '#611E59' },
    ],
    drafts: [
      { label: 'Draft 1', src: asset('77914fcd-3106-422a-9eee-7a6189aed368_rw_600.png', 'ea222275ed5499ad1f5b69c2311c295c'), tint: '#91CA1F' },
      { label: 'Draft 2', src: asset('6d1dab21-2d44-4ce1-a2eb-b3e378f9edee_rw_600.png', '08ee6636fd5ddcc8f80000dd39b3010d'), tint: '#50882D' },
      { label: 'Draft 3', src: asset('ba8acc3a-1847-4a8f-906c-05c6a081dc27_rw_600.png', 'ce523cbffea8ad598d17967347cec460'), tint: '#F5B004' },
      { label: 'Purple draft', src: asset('ecf82959-a49b-4b5b-b1e5-b5fb5c479931_rw_600.png', '3a9ca431317f6cb30f823edfa0e265f3'), tint: '#611E59' },
    ],
  },
  {
    id: 'cookies-selfies',
    title: 'Cookies & Selfies',
    description:
      'I gave this birthday celebration a softer look using pastel colors, confetti and Polaroid-style photography, while keeping the layered shapes and rounded lettering from the campaign.',
    colors: ['#EA005A', '#F6A4B0', '#F3CED2', '#F1BDAC', '#D9D59B', '#FFF0DE'],
    preview: asset('4abe6df0-46a8-420a-b057-e7f6b2c94fd1_rw_600.png', '99e50a44ccf725655b422c4170090b5a'),
    final: [
      { label: 'Final design', src: asset('9064307c-83be-4641-9eb4-8d0c07a1f002_rw_600.jpg', '0903e3a904a92b35ead7cb3001b190b7'), tint: '#F6A4B0' },
      { label: 'Print poster', src: asset('3ac83266-5298-445e-86ce-dc7dddaf239e_rw_1200.png', 'b6b281abc1ef1ed06faaeee8e3623b76'), tint: '#F6A4B0' },
      { label: 'Digital signage', src: asset('18e7f1cd-253d-446d-9991-3b997800230d_rw_1200.jpg', 'd34843d5fd02dce965f9c09a76285de6'), landscape: true, tint: '#F1BDAC' },
    ],
    drafts: [],
  },
];

const summerDesigns: Artwork[] = [
  { label: 'Create Something Great — Campaign overview', src: asset('7edcce01-c834-4378-8bd7-72ef29311792_rw_600.jpg', '35b3cb02fc8e718747cf07c959221e6c'), tint: '#FEBA04' },
  { label: 'Throw the Day Away — Pottery', src: asset('9fa390f6-3882-4a79-a6a7-8c7f7f19ac62_rw_600.jpg', '8435a813898f6557f8c251bdbe8f4763'), tint: '#ACD602' },
  { label: 'Hangin’ with the Gnomies — Ceramic handbuilding', src: asset('290552e8-a42a-42a6-b042-50755ac10066_rw_600.jpg', 'b410e89f7c6f73e70923629811de7293'), tint: '#BE599F' },
  { label: 'Sun’s Out, Brushes Out — Outdoor painting', src: asset('374561ef-a110-4717-9b50-1842fb91c860_rw_600.jpg', 'fae34c5e6d8fac7c7c2596eec7294916'), tint: '#67CDB8' },
];

// STAMP Gallery — Between Signal and Noise
const signalPalette = ['#381C1F', '#824445', '#B0A19D', '#DFD2C3'];

const signalDisplay: Artwork = {
  label: 'Final exhibition display',
  src: asset('4c34e70d-e6e7-49ed-9798-ee057757cefd_rw_1920.jpg', '82394a0d8632bf1233e4468dbb8b36a4'),
  landscape: true,
  tint: '#DFD2C3',
};

const signalCards: Artwork[] = [
  {
    label: 'Printed card — Front',
    src: asset('c1c3dc0e-d58f-460d-9dcd-88a1816ee360_rw_600.jpg', 'd7095310a51ea0d11cfc4daf77f3cf46'),
    tint: '#DFD2C3',
  },
  {
    label: 'Printed card — Back',
    src: asset('bf06a771-ee39-439f-8171-8388a74553a2_rw_600.jpg', '34fdc54e48c776b3a7749fce2ddd233a'),
    tint: '#381C1F',
  },
];

const signalCardPresentation: Artwork = {
  label: 'Printed cards — Front and back',
  src: asset('56b159f7-fa70-4c99-9bfc-fec71f1fd30e_rw_600.png', '05eda6e7c02d61e799b985c2346599b9'),
  tint: '#DFD2C3',
};

const standardDeliverables = [
  '21 × 26 in. standard posters, printed (×2)',
  '21 × 26 in. standard poster (JPG)',
  '1920 × 1080 px Axis TV digital image',
  '1080 × 1350 px Instagram image',
  '1300 × 780 px TerpLink event image',
  '1200 × 675 px Twitter/X & Keep Connected image',
  '1080 × 1920 px Instagram Story',
  '1980 × 1200 px UMD calendar image',
  '1080 × 1080 px Upcoming Events page image',
  '27 × 42 in. Hoff poster',
  '58 × 42 in. Deep Display poster',
];

const sectionTitle = 'text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white';
const paragraph = 'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';
const muted = 'text-sm text-gray-500 dark:text-gray-400';
const divider = 'border-gray-900/10 dark:border-white/10';

function ArtworkCard({
  artwork,
  frame = 'natural',
  transparent = false,
}: {
  artwork: Artwork;
  frame?: 'natural' | 'portrait' | 'wide';
  transparent?: boolean;
}) {
  const fitted = frame !== 'natural';
  const ratio = frame === 'portrait'
    ? 'aspect-[4/5]'
    : frame === 'wide'
      ? 'aspect-[5/3]'
      : '';

  return (
    <figure className="min-w-0">
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label={`Enlarge ${artwork.label}`}
            className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 ${ratio}`}
            style={{
              backgroundColor: transparent
                ? 'transparent'
                : `${artwork.tint ?? '#D8D0B9'}33`,
            }}
          >
            <ImageWithFallback
              src={artwork.src}
              alt={artwork.label}
              loading="lazy"
              decoding="async"
              className={`block w-full ${fitted ? 'h-full object-cover object-center' : 'h-auto object-contain'}`}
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
                className="h-full w-full object-contain"
              />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </figure>
  );
}

function DeliverablesList() {
  return (
    <div className="mt-7">
      <h4 className="mb-3 text-base font-semibold">
        Standard deliverables
      </h4>
      <ul className="list-disc space-y-2 pl-5 text-sm md:text-base leading-relaxed text-gray-700 dark:text-gray-300">
        {standardDeliverables.map(item => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

function Palette({ colors }: { colors: string[] }) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 gap-x-3 gap-y-4">
      {colors.map(color => (
        <div key={color} className="min-w-0">
          <div
            className="h-11 sm:h-14 rounded-md border border-black/10 dark:border-white/15"
            style={{ backgroundColor: color }}
          />
          <p className="mt-1.5 text-[10px] sm:text-xs text-gray-600 dark:text-gray-400 font-mono">{color}</p>
        </div>
      ))}
    </div>
  );
}

function TypographyCard({
  fonts,
  theme = 'henson',
}: {
  fonts: Typeface[];
  theme?: 'henson' | 'summer';
}) {
  return (
    <div className={
      theme === 'henson'
        ? 'rounded-lg p-7 bg-[#DDE8BD] text-[#24410F]'
        : 'rounded-lg p-7 bg-[#67CDB8] text-[#045656]'
    }>
      <h4 className="text-base font-semibold mb-4">Typography</h4>
      <dl className="divide-y divide-black/15">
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
      <p className="mt-5 text-xs leading-relaxed opacity-80">{theme === 'henson' ? 'Ziclets Medium confirmed; other typefaces are visual matches.' : 'Closest visual font matches; exact original typefaces are unconfirmed.'}</p>
    </div>
  );
}

function CampaignInfo({
  date,
  tools,
  deliverables = 'Print posters, digital signage & social media',
}: {
  date: string;
  tools: string[];
  deliverables?: string;
}) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-y ${divider}`}>
      <div>
        <p className={`${muted} mb-1`}>My Role</p>
        <p className="font-medium">Graphic Designer</p>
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

function HensonEvent({ event }: { event: EventDesign }) {
  const isMural = event.id === 'mural';
  const originalDrawing = event.drafts.find(
    artwork => artwork.label === 'Original drawing'
  );
  const drafts = event.drafts.filter(
    artwork => artwork.label !== 'Original drawing'
  );
  const otherFormats = event.final.slice(1);

  return (
    <section id={event.id} className={`scroll-mt-28 border-t ${divider} pt-10 md:pt-14`}>
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-7 md:gap-12 items-start">
        <div className="space-y-6">
          <ArtworkCard artwork={event.final[0]} />
          {isMural && otherFormats.length > 0 && (
            <div>
              <h4 className="text-lg font-semibold mb-3">Digital signage</h4>
              {otherFormats.map(artwork => (
                <ArtworkCard key={artwork.label} artwork={artwork} />
              ))}
            </div>
          )}
        </div>

        <div className="lg:pt-3">
          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">{event.title}</h3>
          <p className={paragraph}>{event.description}</p>
          <h4 className="text-base font-semibold mt-7 mb-3">Color palette</h4>
          <Palette colors={event.colors} />

          {event.id === 'terp-quest' && (
            <div className="mt-7 max-w-sm">
              <h4 className="text-base font-semibold mb-3">
                Color inspiration — Terps After Dark
              </h4>
              <ArtworkCard
                artwork={{
                  label: 'Terps After Dark branding reference',
                  src: asset(
                    '55a82169-14be-4a34-830b-1931ecd2dd79_rw_600.png',
                    '1ed74e751ab7528ad3fd52ee8940a6bd'
                  ),
                  tint: '#611E59',
                }}
              />
            </div>
          )}

          {isMural && <DeliverablesList />}

          {originalDrawing && (
            <div className="mt-7">
              <h4 className="text-base font-semibold mb-3">Original illustration</h4>
              <ArtworkCard artwork={originalDrawing} transparent />
            </div>
          )}
        </div>
      </div>

      {!isMural && otherFormats.length > 0 && (
        <div className="mt-8">
          <h4 className="text-xl font-semibold mb-4">Additional formats</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {otherFormats.map(artwork => (
              <ArtworkCard key={artwork.label} artwork={artwork} frame="wide" />
            ))}
          </div>
        </div>
      )}

      {drafts.length > 0 && (
        <div className="mt-8">
          <h4 className="text-xl font-semibold mb-4">Design explorations</h4>
          <div className={`grid grid-cols-2 gap-4 ${drafts.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4'}`}>
            {drafts.map(artwork => (
              <ArtworkCard key={artwork.label} artwork={artwork} frame="portrait" />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export function StudioAPage() {
  const [activeCampaign, setActiveCampaign] = useState(
    typeof window !== 'undefined' && window.location.hash === '#between-signal-and-noise'
      ? 'between-signal-and-noise'
      : typeof window !== 'undefined' && window.location.hash === '#summer-workshops'
        ? 'summer-workshops'
        : 'henson-week'
  );

  const campaigns = [
    { id: 'henson-week', title: 'Henson Week' },
    { id: 'summer-workshops', title: 'Summer Workshops' },
    { id: 'between-signal-and-noise', title: 'Between Signal and Noise' },
  ];

  return (
    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">
      <div className="max-w-6xl mx-auto">
        <Link to="/#work" className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-rose-500 mb-8">
          <ArrowLeft size={17} /> Back to My Work
        </Link>

        <header className="mb-12">
          <p className={`${muted} mb-3`}>STAMP Marketing & Communications · 2026</p>
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-4">Studio A</h1>
          <p className={`${paragraph} max-w-3xl`}>Visual identities and promotional campaigns for Studio A and STAMP Gallery at the University of Maryland.</p>
          <nav aria-label="Studio A campaigns" className={`mt-7 flex flex-wrap gap-3 sm:gap-4 pb-6 border-b ${divider}`}>
            {campaigns.map(campaign => (
              <a
                key={campaign.id}
                href={`#${campaign.id}`}
                onClick={() => setActiveCampaign(campaign.id)}
                aria-current={activeCampaign === campaign.id ? 'location' : undefined}
                className={`inline-flex items-center justify-center gap-2 rounded-full border border-transparent px-6 py-3 text-sm sm:text-base font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 hover:bg-gradient-to-r hover:from-rose-500 hover:to-pink-500 hover:text-white hover:shadow-lg hover:shadow-rose-500/25 ${activeCampaign === campaign.id
                  ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-500/25'
                  : 'bg-white/75 dark:bg-white/10 text-gray-900 dark:text-white border-white/50 dark:border-white/10'
                }`}
              >
                {campaign.title}
                <ArrowDownRight size={18} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </header>

        {/* CAMPAIGN 1: HENSON WEEK */}
        <section id="henson-week" className="scroll-mt-28 space-y-9">
          <div>
            <h2 className={`${sectionTitle} mb-3`}>Henson Week</h2>
            <p className={`${paragraph} max-w-3xl`}>To celebrate Jim Henson’s 90th birthday, I developed a visual theme inspired by the Henson Week mural and adapted it across three events and the full event calendar.</p>
          </div>

          <CampaignInfo date="September 2026" tools={['Adobe Illustrator', 'Procreate']} />

          <section>
            <h3 className="text-2xl font-semibold mb-5">Visual identity</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TypographyCard fonts={hensonTypefaces} />
              <div>
                <p className="text-base font-semibold mb-3">Color palette</p>
                <Palette colors={hensonPalette} />
              </div>
            </div>
          </section>

          <nav aria-label="Henson Week events" className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {hensonDesigns.map(event => (
              <div key={event.id} className="min-w-0">
                <ArtworkCard
                  artwork={{ label: event.title, src: event.preview, tint: event.final[0].tint }}
                  frame="portrait"
                />
                <a href={`#${event.id}`} className="mt-2 inline-block text-sm font-medium hover:text-rose-500">
                  {event.title}
                </a>
              </div>
            ))}
          </nav>

          {hensonDesigns.map(event => <HensonEvent key={event.id} event={event} />)}

        </section>

        {/* CAMPAIGN 2: SUMMER WORKSHOPS */}
        <section id="summer-workshops" className={`mt-20 md:mt-24 pt-12 scroll-mt-28 space-y-9 border-t ${divider}`}>
          <div>
            <h2 className={`${sectionTitle} mb-3`}>Summer Workshops</h2>
            <p className={`${paragraph} max-w-3xl`}>A summer promotional campaign for Studio A, featuring a main event poster and individual workshop designs. I worked within the studio’s established visual identity and used playful copy to give each activity its own personality.</p>
          </div>

          <CampaignInfo date="July 2026" tools={['Adobe Illustrator']} />

          <section>
            <h3 className="text-2xl font-semibold mb-4">Final designs</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-7">
              {summerDesigns.map(artwork => <ArtworkCard key={artwork.label} artwork={artwork} frame="portrait" />)}
            </div>
          </section>

          <section>
            <h3 className="text-2xl font-semibold mb-4">Working within the brand</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold mb-2">Color & pattern</h4>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">Used Studio A’s established bright colors and organic patterned backgrounds to connect the workshop promotions.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Typography & copywriting</h4>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">Since the designs were fairly simple, I wanted to have some fun with the names. Puns like “Throw the Day Away,” “Hangin’ with the Gnomies” and “Sun’s Out, Brushes Out” gave each workshop a quirky personality. Bold headlines and underlined phrases made the wordplay stand out.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Photography</h4>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">Black-and-white images show the actual activities, standing out against the colorful backgrounds without competing with the event information.</p>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Color palette</h3>
              <Palette colors={summerPalette} />
            </div>
            <TypographyCard fonts={summerTypefaces} theme="summer" />
          </section>
        </section>

        {/* CAMPAIGN 3: BETWEEN SIGNAL AND NOISE */}

        <section
          id="between-signal-and-noise"
          className={`mt-20 md:mt-24 pt-12 scroll-mt-28 space-y-9 border-t ${divider}`}
        >
          <div>
            <h2 className={`${sectionTitle} mb-3`}>Between Signal and Noise</h2>
            <p className="text-base font-medium text-gray-600 dark:text-gray-400 mb-3">
              STAMP Gallery
            </p>
            <p className={`${paragraph} max-w-3xl`}>
              I created promotional materials for STAMP Gallery's MFA
              Midpoint Show, an exhibition featuring Joshua Prince and
              Wednesday Kim, held April 17–May 16, 2026.
            </p>
          </div>

          <CampaignInfo
            date="April 2026"
            tools={['Adobe Illustrator']}
            deliverables="Print posters, printed cards, digital signage & social media"
          />

          {/* The horizontal display stays full-width and uncropped. */}
          <section>
            <h3 className="text-2xl font-semibold mb-4">
              Final exhibition display
            </h3>
            <ArtworkCard artwork={signalDisplay} />
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-12 items-start">
            <div>
              <h3 className="text-2xl font-semibold mb-3">Design approach</h3>
              <p className={paragraph}>
                I wanted the artists' work to remain the focus of the
                promotional materials. I used bold typography, layered
                imagery and a restrained color palette drawn from the
                artwork to reflect the exhibition's visual tension,
                while keeping dates and gallery information easy to scan.
                I adapted the layout across the display and printed cards.
              </p>

              <h4 className="text-base font-semibold mt-7 mb-3">Deliverables</h4>
              <ul className="list-disc space-y-2 pl-5 text-sm md:text-base leading-relaxed text-gray-700 dark:text-gray-300">
                <li>Print posters</li>
                <li>Printed cards — front and back</li>
                <li>Digital signage</li>
                <li>Social media assets</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4">Color palette</h3>
              <Palette colors={signalPalette} />
            </div>
          </section>

          <section className={`border-t ${divider} pt-10 md:pt-14`}>
            <h3 className="text-2xl font-semibold mb-5">Printed cards</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7 items-center">
              <div className="grid grid-cols-2 gap-4 items-start">
                {signalCards.map((artwork, index) => (
                  <div key={artwork.label} className="min-w-0">
                    <ArtworkCard artwork={artwork} />
                    <p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-400">
                      {index === 0 ? 'Front' : 'Back'}
                    </p>
                  </div>
                ))}
              </div>

              <ArtworkCard artwork={signalCardPresentation} />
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