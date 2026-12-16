import {
  ProductCaseStudy,
  type ProductCaseStudyData,
} from '../components/ProductCaseStudy';

const project: ProductCaseStudyData = {
  title: 'Convers8',

  summary:
    'An AI-powered learning platform that helps students understand what they study by explaining concepts out loud.',

  heroImage:
    'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/f4c8dc9b-afef-4624-9ae3-d850e7f1387e_rw_1920.png?h=d928aea8ee78b417a7aca21457bf0d06',

  role: 'Lead UI Designer, Frontend Developer & LLM/API Integration',

  timeline: 'November 16–17, 2025 — Technica Hackathon',

  tools: [
    'Figma',
    'TypeScript',
    'React',
    'Vite',
    'Tailwind CSS',
    'Motion',
    'Gemini',
    'ElevenLabs',
  ],

  tags: [
    'Product Design',
    'UI/UX',
    'AI',
    'Education',
  ],

  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/cidetholiva/Convers8',
      github: true,
    },
    {
      label: 'Devpost',
      href: 'https://devpost.com/software/convers8-fcbvyx?ref_content=my-projects-tab&ref_feature=my_projects',
    },
  ],

  problem:
    'Reading notes can make students feel like they understand a topic, but explaining it out loud often reveals gaps in their understanding.',

  solution:
    'Inspired by the Feynman Technique, we built an AI-powered study companion that allows students to upload notes, explain concepts in their own words, and receive contextual feedback.',

  reframe: {
    beforeLabel: 'Passive learning',
    before: 'Do I recognize this concept?',

    afterLabel: 'Active learning',
    after: 'Can I explain it in my own words?',
  },

  flow: [
    {
      title: 'Upload notes',
      description: 'AI identifies key concepts',
    },
    {
      title: 'Explain out loud',
      description: 'Practice in your own words',
    },
    {
      title: 'Receive feedback',
      description: 'Address gaps in understanding',
    },
  ],

  process: [
    {
      title: 'Designing a conversation',
      description:
        'I designed the interface around a simple conversational learning flow, focusing on clear upload, speaking, and feedback states.',
    },
    {
      title: 'Connecting AI services',
      description:
        'We used Gemini for note analysis and AI reasoning, alongside ElevenLabs for natural voice responses. I worked on the frontend and API integration to bring the experience together.',
    },
  ],

  artifacts: [
    {
      type: 'embed',
      title: 'Final Product',
      src: 'https://www.youtube.com/embed/48hY_vHpV8M',
    },
  ],

  metrics: [
    {
      value: '2',
      label: 'AI services integrated',
    },
    {
      value: '2 days',
      label: 'Technica Hackathon',
    },
  ],

  outcomeTitle: 'What We Built',

  outcome:
    'A working AI-powered learning prototype that supports note uploads, spoken explanations, and contextual voice feedback in one continuous experience.',

  reflection:
    'Convers8 taught me that designing with AI requires just as much attention to interaction design and responsiveness as it does to the technology itself.',

  next:
    'Test the experience with students, improve feedback quality, and explore ways to track learning progress across multiple sessions.',
};

export function ProjectConvers8() {
  return <ProductCaseStudy project={project} />;
}