export const projectCategories = [
  'Product & UX/UI Design',
  'Full-Stack Development',
  'Graphic Design & Marketing',
  'Immersive Media & Games',
  'Animation & Art',
  'Data & AI',
] as const;

export type ProjectCategory =
  typeof projectCategories[number];

export type ArchiveProject = {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  categories: ProjectCategory[];
  tags: string[];
  years: number[];
};

export type GraphicDesignProject = ArchiveProject & {
  artwork: string[];
};

const cdn =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/';

/* ==============================
   OPTIMIZED THUMBNAILS
============================== */

const existingCovers = import.meta.glob(
  '../assets/archive/*.webp',
  {
    eager: true,
    import: 'default',
    query: '?url',
  }
) as Record<string, string>;

const localThumbnail = (id: string) =>
  existingCovers[`../assets/archive/${id}-thumb.webp`];

const cover = (id: string, original: string) =>
  localThumbnail(id) ??
  existingCovers[`../assets/archive/${id}.webp`] ??
  `${cdn}${original}`;

const currentCover = (id: string, original: string) =>
  localThumbnail(id) ?? `${cdn}${original}`;

/* ==============================
   GRAPHIC DESIGN CLIENTS
============================== */

type ClientDefinition = {
  id: string;
  title: string;
  description?: string;
  years?: number[];
  coverImage?: string;
  link?: string;
};

const clients: ClientDefinition[] = [
  {
    id: 'mica',
    title: 'MICA',
    link: '/project/mica',
    description:
      'Campaign identities for heritage month celebrations and cultural programming at UMD’s Multicultural Involvement & Community Advocacy (MICA).',
    years: [2026],
    coverImage: `${cdn}fdb81927-c9cb-4097-ab34-91bdf9e8402a_rw_3840.jpg?h=b3a550e938f8b6332826e4c1428f8b12`,
  },

  {
    id: 'studio-a',
    title: 'Studio A',
    link: '/project/studio-a',
    description:
      'Campaign identities, event promotions, and creative marketing for Studio A.',
    years: [2026],
    coverImage: `${cdn}b94c8779-6a82-481d-9b6e-14614ade7719_rw_1920.png?h=358d83342e51b8eb2cf7c1120a371ff4`,
  },

  {
    id: 'colorstack',
    title: 'ColorStack',
    description:
      'Leading marketing and designing social media graphics for ColorStack UMD, promoting events, mentorship, workshops and community outreach.',
    years: [2026],
    coverImage: `${cdn}f17ce181-b367-4ab3-a969-8d77ff360523_rw_1200.jpeg?h=db83b7c31783f50be1cab07f8ef7b46f`,
    link: '/project/colorstack',
  },

  {
    id: 'risucon',
    title: 'RisuCon',
    description:
      'A comic-book-inspired redesign of promotional graphics for RisuCon, highlighting cosplay activities and the convention’s energetic visual identity.',
    years: [2026],
    coverImage: `${cdn}8fce9947-93e3-4602-84f6-d5cf52fa96ff_rw_1200.jpeg?h=767befb44486299154ef64af82f45195`,
    link: '/project/risucon',
  },

  {
    id: 'dj-kobra',
    title: 'DJ Kobra × Looney’s',
    description:
      'Nightlife event promotion for Kobra’s Afrolooneys, featuring independently sourced performance imagery, photo editing, and a bold pink visual identity.',
    years: [2026],
    coverImage: `${cdn}b54c1475-cd98-4634-99d8-6d404fac56ee_rw_1200.jpeg?h=abf8788cc069087b83d4462a81dfe6b8`,
    link: '/project/dj-kobra',
  },

  {
    id: 'hope-center',
    title: 'Hope Center',
    description:
      'Social media management, original photography, and promotional designs for Hope Center’s Huddle Week and Hope Sunday Live.',
    years: [2023],
    coverImage: `${cdn}34cb76a7-f29f-4a57-b798-0f1aa6fbe6b7_rw_1200.jpeg?h=17459b71b2640333c9525a49cd92c0fc`,
    link: '/project/hope-center',
  },

  {
    id: 'jb-pac',
    title: 'JB Pac',
    description:
      'Commissioned front and back cover artwork for local musician JB Pac’s Save Your Soul EP, exploring light, darkness and spiritual imagery.',
    years: [2024],
    coverImage: `${cdn}fdd291f8-5d46-4404-9e8c-4f64748a4664_rw_600.png?h=af70197f0fe04186264cf2d57af44849`,
    link: '/project/jb-pac',
  },

  {
    id: 'astro-tv-nani-fc',
    title: 'AstroTV & Nani FC',
    description:
      'Commissioned sports graphics exploring visual directions for a planned Ricardo Carvalho player announcement.',
    years: [2025],
    coverImage: `${cdn}62a0a03a-4aaf-458e-9638-1e76a84ff511_rw_1200.jpeg?h=e7561b8259efb5d75790fc1705c99d9e`,
    link: '/project/astro-tv-nani-fc',
  },

  {
    id: 'servpro',
    title: 'ServPro',
    description:
      'Weekly testimonial designs and social media marketing for SERVPRO.',
    years: [2023],
    coverImage: `${cdn}27c86f9a-257d-4396-8b18-0264c41f4e5d_rw_600.png?h=c4fd6d7b4b2cef8fc9cfafe8d2f9293e`,
    link: '/project/servpro',
  },

  {
    id: 'principal-gallery',
    title: 'Principle Gallery',
    description:
      'Exhibition marketing and promotional graphics for Principle Gallery’s Bodies of Work exhibition and live figure painting demonstration.',
    years: [2026],
    coverImage: `${cdn}fcc2c301-709d-4abd-bb66-ff1bb3b9c001_rw_1200.jpg?h=43c56cbaaa28b32e6e76213d9bdee685`,
    link: '/project/principle-gallery',
  },

  {
    id: 'waverly-street-gallery',
    title: 'Waverly Street Gallery',
    description:
      'Exhibition graphics for Waverly Street Gallery’s Transcendent Terrains, highlighting Sarah Spector’s abstract paintings through color and typography.',
    years: [2026],
    coverImage: `${cdn}0ad475cf-b134-4e2c-ac23-6c33f6f91b39_rw_1200.png?h=3c4a3d36e2bb0b0a2f638a8c0b1d803c`,
    link: '/project/waverly-street-gallery',
  },

  {
    id: 'new-orleans-drawing-group',
    title: 'New Orleans Drawing Group',
    description:
      'Layered paper-cutout promotional graphics for New Orleans Drawing Group’s figure drawing sessions and A Model’s Discussion event.',
    years: [2026],
    coverImage: `${cdn}902bac1f-cde6-49d1-8688-2c3b97d1e090_rw_1200.png?h=6370cdcc176e2c925ec0cdcab989fc05`,
    link: '/project/new-orleans-drawing-group',
  },

  {
    id: 'terpzone',
    title: 'TerpZone',
    description:
      'Original photography, visual identities, and promotional campaigns for TerpZone at the University of Maryland.',
    years: [2025, 2026],
    coverImage: `${cdn}c303efda-a49c-41ac-84d5-000a6c83edd1_rw_1200.jpg?h=1f8d991c7b52ed975d88123dc7406e33`,
    link: '/project/terpzone',
  },
];

/* ==============================
   GRAPHIC DESIGN ARTWORK
============================== */

const clientImages = import.meta.glob(
  '../assets/graphic-design/*/*.{png,jpg,jpeg,webp,gif,avif}',
  {
    eager: true,
    import: 'default',
    query: '?url',
  }
) as Record<string, string>;

const artworkByClient =
  new Map<string, [string, string][]>();

for (const [path, url] of Object.entries(clientImages)) {

  const clientId = path
    .split('/graphic-design/')[1]
    ?.split('/')[0];

  if (!clientId) continue;

  const files = artworkByClient.get(clientId);

  if (files) {
    files.push([path, url]);
  } else {
    artworkByClient.set(clientId, [[path, url]]);
  }
}

/* ==============================
   TEMPORARY COVER IMAGES
============================== */

function placeholderCover(title: string) {

  const safeTitle = title
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const fontSize = title.length > 24 ? 42 : 64;

  const artwork = `
    <svg xmlns="http://www.w3.org/2000/svg"
      width="1600"
      height="900"
      viewBox="0 0 1600 900">
      <rect
        width="1600"
        height="900"
        fill="#eadce4"
      />
      <text
        x="800"
        y="450"
        fill="#49323f"
        font-family="Georgia, serif"
        font-size="${fontSize}"
        text-anchor="middle"
        dominant-baseline="middle"
      >${safeTitle}</text>
    </svg>
  `;

  return `data:image/svg+xml,${encodeURIComponent(artwork)}`;
}

/* ==============================
   GRAPHIC DESIGN PROJECTS
============================== */

export const graphicDesignProjects: GraphicDesignProject[] =
  clients.map((client): GraphicDesignProject => {

    const files = (artworkByClient.get(client.id) ?? [])
      .sort(([a], [b]) => {

        const aCover = /\/cover\.[^.]+$/i.test(a);
        const bCover = /\/cover\.[^.]+$/i.test(b);

        if (aCover !== bCover) {
          return aCover ? -1 : 1;
        }

        return a.localeCompare(b, undefined, {
          numeric: true,
        });

      });

    const artwork = files.map(([, url]) => url);

    return {
      id: client.id,
      title: client.title,

      description:
        client.description ??
        `Graphic design work for ${client.title}.`,

      image:
        ([
          'terpzone',
          'hope-center',
          'principal-gallery',
          'colorstack',
          'jb-pac',
          'waverly-street-gallery',
          'new-orleans-drawing-group',
          'risucon',
          'dj-kobra',
          'astro-tv-nani-fc',
        ].includes(client.id)
          ? client.coverImage
          : undefined) ??
        localThumbnail(client.id) ??
        client.coverImage ??
        artwork[0] ??
        placeholderCover(client.title),

      link: client.link ?? `/graphic-design?client=${client.id}`,

      categories: ['Graphic Design & Marketing'],
      tags: ['Graphic Design'],
      years: client.years ?? [],
      artwork,
    };

  });

/* ==============================
   ALL PORTFOLIO PROJECTS
============================== */

const originalArchiveProjects: ArchiveProject[] = [

  /* PRODUCT & UX/UI DESIGN */

  {
    id: 'majordecisions',
    title: 'Major Decisions',
    description:
      'A full-stack web application that helps students find majors and courses based on the careers they want to pursue.',

    image: currentCover(
      'majordecisions',
      '1335e521-8f80-4e3e-bf65-2afe93667b92_rw_1920.png?h=57c2af5b36044ca5a3c9f257e3507dbe'
    ),

    link: '/project/majordecisions',

    categories: [
      'Product & UX/UI Design',
      'Full-Stack Development',
    ],

    tags: [
      'Product Design',
      'UX Research',
      'Full-Stack',
    ],

    years: [2025],
  },

  {
    id: 'techtopia',
    title: 'Techtopia',
    description:
      'A game-based learning platform designed to help Tech Turn Up students stay connected and continue building skills after summer programming.',

    image: currentCover(
      'techtopia',
      '9265c082-0826-4b80-bbb6-74fea65a9225_rw_1920.png?h=b3a8b494bc1998aee0d8689035beb9a5'
    ),

    link: '/project/techtopia',

    categories: ['Product & UX/UI Design'],

    tags: [
      'Product Design',
      'Game Design',
      'UI/UX',
      'Education',
    ],

    years: [2026],
  },

  {
    id: 'clarity',
    title: 'CLARITY – CTIS, Inc.',
    description:
      'An AI-enabled clinical trial protocol review platform that centralizes document submission, reviewer workflows and AI-assisted findings.',

    image: currentCover(
      'clarity',
      'd72214d6-0221-4f0e-b537-4992f2e99701_rw_1920.png?h=df855b08742303062c56cc0b175cc102'
    ),

    link: '/project/clarity',

    categories: [
      'Product & UX/UI Design',
      'Full-Stack Development',
      'Data & AI',
    ],

    tags: [
      'Product Design',
      'Frontend Development',
      'AI',
    ],

    years: [2026],
  },

  {
    id: 'convers8',
    title: 'Convers8',
    description:
      'An AI-powered learning platform that helps students understand what they study by explaining concepts out loud.',

    image: cover(
      'convers8',
      '0c32ea52-d82d-4c9d-8b48-83f4070d16db_rw_1920.png?h=591885a7518c403bbb24815f3845b356'
    ),

    link: '/project/convers8',

    categories: [
      'Product & UX/UI Design',
      'Full-Stack Development',
      'Data & AI',
    ],

    tags: [
      'Interaction Design',
      'Conversational AI',
      'Frontend',
    ],

    years: [2025],
  },

  {
    id: 'iconsultancy',
    title: 'iConsultancy',
    description:
      'A user-centered website redesign that helps students and partners understand UMD’s iConsultancy program and get involved.',

    image: cover(
      'iconsultancy',
      'b00a0584-3aae-4810-9f07-2ebbb22c4e2a_rw_1200.png?h=d739c57573dc5536b879c1dd1788ca55'
    ),

    link: '/project/iconsultancy',

    categories: ['Product & UX/UI Design'],

    tags: [
      'UX Research',
      'Accessibility',
      'Information Architecture',
    ],

    years: [2025],
  },

  {
    id: 'snaplens',
    title: 'Body Tracking Snap Lens',
    description:
      'An interactive Snapchat lens using body tracking, 3D character animation, and real-time movement.',

    image: `${cdn}2729e43e-a294-40c4-a628-f0a98a2b5921_rw_1200.jpeg?h=930bead9e8746492199359523defd5f6`,

    link: '/project/snaplens',

    categories: ['Immersive Media & Games'],

    tags: [
      'AR',
      'Body Tracking',
      '3D Animation',
    ],

    years: [],
  },

  {
    id: 'trustfund',
    title: 'TrustFund',
    description:
      'A mobile finance prototype that helps parents and teens communicate about spending, requests, and financial responsibility.',

    image: cover(
      'trustfund',
      'bf4ee631-41bc-48c9-bced-7d5c5ed0b95c_rw_1200.png?h=826194631606971fa860f873d01c06a6'
    ),

    link: '/project/trustfund',

    categories: ['Product & UX/UI Design'],

    tags: [
      'Product Design',
      'Fintech',
      'Mobile Design',
    ],

    years: [2024],
  },

  {
    id: 'touchdowntravels',
    title: 'Touchdown Travels',
    description:
      'A mobile travel planning and booking concept that brings trip research, itineraries, and reservations together.',

    image: cover(
      'touchdowntravels',
      'e047b9b8-732d-42e0-af84-98fa429fc583_rw_1920.png?h=1b3f873a19ad72f028edd25692310ac5'
    ),

    link: '/project/touchdowntravels',

    categories: ['Product & UX/UI Design'],

    tags: [
      'Product Design',
      'UX Research',
      'Mobile Design',
    ],

    years: [2024],
  },

  /* IMMERSIVE MEDIA & GAMES */

  {
    id: 'lightmotion',
    title: 'Gymify AR',
    description:
      'An AR fitness prototype that makes solo workouts feel more social through shared virtual workout experiences.',

    image: cover(
      'lightmotion',
      'b54951f0-6e77-4276-a18e-6e8261cab228_rw_1920.png?h=4fbc19c9d7586a4af5c0c40236c9a694'
    ),

    link: '/project/lightmotion',

    categories: [
      'Immersive Media & Games',
      'Product & UX/UI Design',
    ],

    tags: [
      'AR',
      'Interaction Design',
      'Fitness',
    ],

    years: [2025],
  },

  {
    id: 'vrmeditation',
    title: "Zideth's Saga",
    description:
      'An open-world VR adventure focused on exploration and interactive storytelling.',

    image: `${cdn}0158a42b-7598-4ecd-946c-201dbfff7585_rw_1200.png?h=c1b0aef12d3084338a13d26f9893c416`,

    link: '/project/vrmeditation',

    categories: ['Immersive Media & Games'],

    tags: [
      'VR',
      'Unity',
      'Adventure',
    ],

    years: [2024],
  },

  {
    id: 'arcityexplorer',
    title: 'Stranded',
    description:
      'A low-stress survival game combining retro visuals, resource collection, and immersive audio.',

    image: cover(
      'arcityexplorer',
      'd638fad4-04cf-4627-b8b4-8974a58769ef_rw_1920.png?h=5b98bf3ec2afea8eb3c78bca767c9318'
    ),

    link: '/project/arcityexplorer',

    categories: ['Immersive Media & Games'],

    tags: [
      'Unity',
      'Game Design',
      'Survival',
    ],

    years: [2024],
  },

  /* ANIMATION & INTERACTIVE STORYTELLING */

  {
    id: 'animation',
    title: 'Alone With My Feelings',
    description:
      "A mixed-media animation exploring anxiety and tiredness through illustration, photography, and a girl's dreams.",

    image: `${cdn}c4e69114-81bb-4226-991d-d962f4842a3e_rw_1200.gif?h=45daf048328c1bc76d19f0e52338d13a`,

    link: '/creative-coding/animation',

    categories: ['Animation & Art'],

    tags: [
      '2D Animation',
      'Mixed Media',
      'Visual Storytelling',
    ],

    years: [],
  },

  {
    id: 'what-was-that',
    title: 'What was that?',
    description:
      'An experimental 2D animation bringing everyday doodles to life through playful motion and unexpected sound effects.',

    image: `${cdn}eb6d3add-890a-4a03-8178-2b3ae0f937b2_rw_1200.gif?h=22b72e661e123999685089c6e20fce30`,

    link: '/creative-coding/what-was-that',

    categories: ['Animation & Art'],

    tags: [
      '2D Animation',
      'Character Design',
      'Sound Design',
    ],

    years: [],
  },

  /* DATA & AI */

  {
    id: 'beats',
    title: 'Beats by Dre — Consumer Insights',
    description:
      'Consumer data analysis exploring insights and opportunities for the Beats by Dre brand.',

    image: cover(
      'beats',
      '03354bd6-7331-49c6-8e3d-d06c2e6a8772_rw_3840.png?h=60a7c58d9d3899086800cb39b969cd95'
    ),

    link: '/data-analytics/beats',

    categories: ['Data & AI'],

    tags: [
      'SQL',
      'Python',
      'Tableau',
    ],

    years: [],
  },

  {
    id: 'academic',
    title: 'Data Analytics Coursework',
    description:
      'Explorations in statistics, machine learning, data visualization, and information systems.',

    image: cover(
      'academic',
      'ec3038ac-cc53-407f-909a-11372cb9d5f7_rw_1920.png?h=be1b946cc3bdffe6def427209086465e'
    ),

    link: '/data-analytics/academic',

    categories: ['Data & AI'],

    tags: [
      'R',
      'Machine Learning',
      'Statistics',
    ],

    years: [],
  },

  /* CREATIVE CODING & ART */

  {
    id: 'visual-art',
    title: 'Studio Art Foundations',
    description:
      'Explorations in drawing, color theory, shading, and visual composition.',

    image: `${cdn}5bcd33f0-b1a5-4b24-8130-9a2cffa93e8d_rw_600.png?h=bc7a9926ac8f119b93a5db82b18a9aea`,

    link: '/creative-coding/visual-art',

    categories: ['Animation & Art'],

    tags: [
      'Drawing',
      'Color Theory',
      'Composition',
    ],

    years: [2023],
  },

  {
    id: 'p5js',
    title: 'Creative Coding',
    description:
      'Experimental digital art and interactive experiences created with p5.js and OpenProcessing.',

    image: `${cdn}f24c8985-892e-4655-b846-32b520e4eb43.png?h=c76dcfd24110d613007a0e8e6769a9e9`,

    link: '/creative-coding/p5js',

    categories: ['Animation & Art'],

    tags: [
      'Creative Coding',
      'Generative Art',
      'Interactive Experiences',
    ],

    years: [],
  },

  /* IMMERSIVE MEDIA & GAMES (CONTINUED) */

  {
    id: 'dreamscape',
    title: 'I.M.Dead',
    description:
      'A VR escape room horror game set in a haunted university building.',

    image: `${cdn}3599a712-6cf2-4009-9f03-ed7284b7f967_rw_1200.gif?h=90abbf92f98c610e19a52a245751e50a`,

    link: '/project/dreamscape',

    categories: ['Immersive Media & Games'],

    tags: [
      'VR',
      'Unity',
      'Escape Room',
    ],

    years: [2025],
  },

  /* GRAPHIC DESIGN & MARKETING */

  ...graphicDesignProjects,

];

/* ==============================
   OPTIMIZED ARCHIVE EXPORT

   Use local WebP thumbnails
   when available.

   Preserve original GIFs.
   Fall back to original images.
============================== */

export const archiveProjects: ArchiveProject[] =
  originalArchiveProjects.map(project => ({
    ...project,

    image: /\.(gif)(?:\?|$)/i.test(project.image)
      ? project.image
      : localThumbnail(project.id) ?? project.image,
  }));