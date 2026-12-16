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

const existingCovers = import.meta.glob(
  '../assets/archive/*.webp',
  {
    eager: true,
    import: 'default',
    query: '?url',
  }
) as Record<string, string>;

const cover = (id: string, original: string) =>
  existingCovers[`../assets/archive/${id}.webp`] ??
  `${cdn}${original}`;


// =========================================
// GRAPHIC DESIGN CLIENTS
// =========================================

type ClientDefinition = {
  id: string;
  title: string;
  description?: string;
  years?: number[];
};

const clients: ClientDefinition[] = [
  {
    id: 'studio-a',
    title: 'Studio A',
  },
  {
    id: 'terpzone',
    title: 'TerpZone',
  },
  {
    id: 'mica',
    title: 'MICA',
  },
  {
    id: 'servpro',
    title: 'ServPro',
    years: [2024],
  },
  {
    id: 'colorstack',
    title: 'ColorStack',
    years: [2026],
  },
  {
    id: 'principal-gallery',
    title: 'Principal Gallery',
    years: [2026],
  },
  {
    id: 'waverly-street-gallery',
    title: 'Waverly Street Gallery',
    years: [2026],
  },
  {
    id: 'new-orleans-drawing-group',
    title: 'New Orleans Drawing Group',
    years: [2026],
  },
  {
    id: 'risucon',
    title: 'RisuCon',
    years: [2026],
  },
  {
    id: 'astro-tv-nani-fc',
    title: 'Astro TV, Nani FC',
  },
  {
    id: 'nb-studios',
    title: 'NB Studios',
  },
  {
    id: 'latinos-in-computing',
    title: 'Latinos in Computing',
    years: [2026],
  },
  {
    id: 'jb-pac',
    title: 'JB Pac',
  },
  {
    id: 'hope-center',
    title: 'Hope Center',
  },
];


// Automatically find each client's artwork.

const clientImages = import.meta.glob(
  '../assets/graphic-design/*/*.{png,jpg,jpeg,webp,gif,avif}',
  {
    eager: true,
    import: 'default',
    query: '?url',
  }
) as Record<string, string>;


// Temporary cover until artwork is added.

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


// Individual graphic design projects.

export const graphicDesignProjects: GraphicDesignProject[] =
  clients.map((client): GraphicDesignProject => {
    const files = Object.entries(clientImages)
      .filter(([path]) =>
        path.includes(
          `/graphic-design/${client.id}/`
        )
      )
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
        artwork[0] ??
        placeholderCover(client.title),

      link: `/graphic-design?client=${client.id}`,

      categories: [
        'Graphic Design & Marketing',
      ],

      tags: ['Graphic Design'],

      years: client.years ?? [],

      artwork,
    };
  });


// =========================================
// ALL PORTFOLIO PROJECTS
// =========================================

export const archiveProjects: ArchiveProject[] = [

  // =======================================
  // MAJOR DECISIONS
  // =======================================

  {
    id: 'majordecisions',
    title: 'Major Decisions',

    description:
      'A full-stack web application that helps students find majors and courses based on the careers they want to pursue.',

    image:
      'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/1335e521-8f80-4e3e-bf65-2afe93667b92_rw_1920.png?h=57c2af5b36044ca5a3c9f257e3507dbe',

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


  // =======================================
  // CLARITY — CTIS
  // =======================================

  {
    id: 'clarity',
    title: 'CLARITY — CTIS, Inc.',

    description:
      'An AI-enabled clinical trial protocol review platform that centralizes document submissions, review workflows, deadlines, and decisions.',

    image:
      'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/d72214d6-0221-4f0e-b537-4992f2e99701_rw_1920.png?h=df855b08742303062c56cc0b175cc102',

    link: '/project/clarity',

    categories: [
      'Product & UX/UI Design',
      'Full-Stack Development',
      'Data & AI',
    ],

    tags: [
      'Product Design',
      'Frontend',
      'AI',
      'Health Tech',
    ],

    years: [2026],
  },


  // =======================================
  // TECHTOPIA
  // =======================================

  {
    id: 'techtopia',
    title: 'Techtopia',

    description:
      'A game-based learning platform designed to help Tech Turn Up students stay connected and continue building skills after summer programming.',

    image:
      'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/9265c082-0826-4b80-bbb6-74fea65a9225_rw_1920.png?h=b3a8b494bc1998aee0d8689035beb9a5',

    link: '/project/techtopia',

    categories: [
      'Product & UX/UI Design',
    ],

    tags: [
      'Product Design',
      'Game Design',
      'UI/UX',
      'Education',
    ],

    years: [2026],
  },


  // =======================================
  // CONVERS8
  // =======================================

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


  // =======================================
  // ICONSULTANCY
  // =======================================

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

    categories: [
      'Product & UX/UI Design',
    ],

    tags: [
      'UX Research',
      'Accessibility',
      'Information Architecture',
    ],

    years: [2025],
  },


  // =======================================
  // SNAP LENS
  // =======================================

  {
    id: 'snaplens',
    title: 'Body Tracking Snap Lens',

    description:
      'An interactive Snapchat lens using body tracking, 3D character animation, and real-time movement.',

    image: cover(
      'snaplens',
      '68540181-1e44-47a8-a7cf-9dfb1e06ff79_rw_1200.png?h=67a910ca761c0dbe221b7e6da6b595de'
    ),

    link: '/project/snaplens',

    categories: [
      'Immersive Media & Games',
      'Animation & Art',
    ],

    tags: [
      'AR',
      'Body Tracking',
      '3D Animation',
    ],

    years: [],
  },


  // =======================================
  // TRUSTFUND
  // =======================================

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

    categories: [
      'Product & UX/UI Design',
    ],

    tags: [
      'Product Design',
      'Fintech',
      'Mobile Design',
    ],

    years: [2024],
  },


  // =======================================
  // TOUCHDOWN TRAVELS
  // =======================================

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

    categories: [
      'Product & UX/UI Design',
    ],

    tags: [
      'Product Design',
      'UX Research',
      'Mobile Design',
    ],

    years: [2024],
  },


  // =======================================
  // GYMIFY AR
  // =======================================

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


  // =======================================
  // ZIDETH'S SAGA
  // =======================================

  {
    id: 'vrmeditation',
    title: "Zideth's Saga",

    description:
      'An open-world VR adventure focused on exploration and interactive storytelling.',

    image: cover(
      'vrmeditation',
      'c6148512-b125-4f38-828f-e933c111aa52_rw_1200.png?h=369e960cb0313a08cd2e5147d9476232'
    ),

    link: '/project/vrmeditation',

    categories: [
      'Immersive Media & Games',
    ],

    tags: [
      'VR',
      'Unity',
      'Adventure',
    ],

    years: [],
  },


  // =======================================
  // STRANDED
  // =======================================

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

    categories: [
      'Immersive Media & Games',
    ],

    tags: [
      'Unity',
      'Game Design',
      'Survival',
    ],

    years: [],
  },


  // =======================================
  // CREATIVE CODING
  // =======================================

  {
    id: 'p5js',
    title: 'Creative Coding',

    description:
      'Experimental digital art and interactive experiences created with p5.js and OpenProcessing.',

    image: cover(
      'p5js',
      'f24c8985-892e-4655-b846-32b520e4eb43_rw_1920.png?h=b0b6ae88018f3738ea65bb85ef8a317b'
    ),

    link: '/creative-coding/p5js',

    categories: [
      'Animation & Art',
    ],

    tags: [
      'p5.js',
      'Creative Coding',
    ],

    years: [],
  },


  // =======================================
  // STUDIO ART FOUNDATIONS
  // =======================================

  {
    id: 'visual-art',
    title: 'Studio Art Foundations',

    description:
      'Explorations in drawing, color theory, shading, and visual composition.',

    image: cover(
      'visual-art',
      '9fa70a97-1d4f-4fc8-86f2-03966104bc01_rw_1200.png?h=f5f84fbe406c629aa2c3399140ae9c60'
    ),

    link: '/creative-coding/visual-art',

    categories: [
      'Animation & Art',
    ],

    tags: [
      'Drawing',
      'Color Theory',
      'Composition',
    ],

    years: [],
  },


  // =======================================
  // BEATS BY DRE
  // =======================================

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

    categories: [
      'Data & AI',
    ],

    tags: [
      'SQL',
      'Python',
      'Tableau',
    ],

    years: [],
  },


  // =======================================
  // ACADEMIC DATA
  // =======================================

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

    categories: [
      'Data & AI',
    ],

    tags: [
      'R',
      'Machine Learning',
      'Statistics',
    ],

    years: [],
  },


  // =======================================
  // ANIMATION & MOTION
  // =======================================

  {
    id: 'animation',
    title: 'Animation & Motion',

    description:
      'Motion design and animation that enhance visual storytelling.',

    image: cover(
      'animation',
      '92d4f125-b9e8-4ac4-b582-68596f92407b_rw_1920.png?h=3c7e8c0b9522b932a17d88e6b123ed10'
    ),

    link: '/creative-coding/animation',

    categories: [
      'Animation & Art',
    ],

    tags: [
      'Procreate',
      'Illustrator',
      'Animation',
    ],

    years: [],
  },


  // =======================================
  // I.M.DEAD
  // =======================================

  {
    id: 'dreamscape',
    title: 'I.M.Dead',

    description:
      'A VR escape room horror game set in a haunted university building.',

    image: cover(
      'dreamscape',
      '3f5f8a0b-02ae-4f57-b92b-c88091e40076_rw_1200.png?h=6792b90a7e7c97a54465e577791a1936'
    ),

    link: '/project/dreamscape',

    categories: [
      'Immersive Media & Games',
    ],

    tags: [
      'VR',
      'Unity',
      'Escape Room',
    ],

    years: [],
  },


  // =======================================
  // GRAPHIC DESIGN & MARKETING CLIENTS
  // =======================================

  ...graphicDesignProjects,

];