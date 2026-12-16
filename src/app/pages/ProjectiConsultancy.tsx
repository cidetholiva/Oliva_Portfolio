import {
  ProductCaseStudy,
  type ProductCaseStudyData,
} from '../components/ProductCaseStudy';

const project: ProductCaseStudyData = {
  title: 'iConsultancy',

  summary:
    'A user-centered website redesign that helps students and partners understand UMD’s iConsultancy program and get involved.',

  heroImage:
    'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/b00a0584-3aae-4810-9f07-2ebbb22c4e2a_rw_1200.png?h=d739c57573dc5536b879c1dd1788ca55',

  role: 'UX Researcher & Designer',

  timeline: 'January–May 2025',

  tools: [
    'Figma',
    'Framer',
    'Miro',
    'Jira',
  ],

  tags: [
    'UI/UX',
    'User Research',
    'Accessibility',
    'Information Architecture',
  ],

  links: [
    {
      label: 'View Prototype',
      href: 'https://numerous-skills-295253-70ff41a48.framer.app/',
    },
  ],

  problem:
    'The existing website made it difficult for students, faculty, and potential partners to understand the program. Dense content and scattered navigation made important information difficult to find.',

  solution:
    'We redesigned the website around the needs of its different audiences, making project examples, program expectations, and partnership opportunities more accessible.',

  reframe: {
    beforeLabel: 'Content-first approach',
    before: 'Organize around existing information',

    afterLabel: 'User-first approach',
    after: 'Organize around what people need',
  },

  flow: [
    {
      title: 'Explore the program',
      description: 'Understand what iConsultancy offers',
    },
    {
      title: 'Discover projects',
      description: 'Explore previous student work',
    },
    {
      title: 'Get involved',
      description: 'Find the appropriate next steps',
    },
  ],

  process: [
    {
      title: 'Understanding stakeholder needs',
      description:
        'We met with the client, evaluated the existing website, and created personas and information architecture diagrams to identify content and navigation gaps.',
    },
    {
      title: 'Designing for clarity',
      description:
        'We developed low-fidelity wireframes before moving into Figma and Framer prototypes. Our focus was accessibility, clear navigation, and better visibility of student work.',
    },
  ],

  artifacts: [
    {
      type: 'embed',
      title: 'Research & Design Deliverable',
      src: 'https://www.canva.com/design/DAG5qmsIkK0/vOeG2pTEvjQcSOqSt1BnsQ/view?embed',
    },
  ],

  outcomeTitle: 'What We Built',

  outcome:
    'A redesigned website prototype that gives potential partners a clearer understanding of the program while helping students and faculty navigate projects and resources.',

  reflection:
    'This project reinforced the importance of information architecture when designing for multiple audiences. Sometimes improving the user experience means reorganizing existing information rather than adding more content.',

  next:
    'Incorporate additional client stories, refine the onboarding experience, and validate the redesign with each stakeholder group.',
};

export function ProjectiConsultancy() {
  return <ProductCaseStudy project={project} />;
}