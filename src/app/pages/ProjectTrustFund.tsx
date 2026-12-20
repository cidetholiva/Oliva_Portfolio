import {
  ProductCaseStudy,
  type ProductCaseStudyData,
} from '../components/ProductCaseStudy';

const project: ProductCaseStudyData = {
  title: 'TrustFund',

  summary:
    'A mobile finance prototype that helps parents and teens communicate about spending, requests, and financial responsibility.',

  heroImage:
    'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/bf4ee631-41bc-48c9-bced-7d5c5ed0b95c_rw_1200.png?h=826194631606971fa860f873d01c06a6',

  role: 'Lead UX/UI Designer & Frontend Developer',

  timeline: 'April 11–13, 2025 — Bitcamp Hackathon',

  tools: [
    'Figma',
    'TypeScript',
    'JavaScript',
    'React Native',
    'Expo',
  ],

  tags: [
    'Product Design',
    'Mobile Design',
    'Fintech',
    'Frontend',
  ],

  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/cidetholiva/TrustFund',
      github: true,
    },
    {
      label: 'Devpost',
      href: 'https://devpost.com/software/trustfund',
    },
  ],

  problem:
    'Money conversations between parents and teens can become stressful when expectations, spending, and financial requests are not clearly communicated.',

  solution:
    'We designed a mobile experience that helps teens practice financial independence while giving parents visibility into spending and financial requests.',

  reframe: {
    beforeLabel: 'Parent oversight',
    before: 'Control every purchase',

    afterLabel: 'Shared understanding',
    after: 'Build financial responsibility together',
  },

  flow: [
    {
      title: 'Request funds',
      description: 'Teens explain what they need',
    },
    {
      title: 'Review requests',
      description: 'Parents approve or decline',
    },
    {
      title: 'Track activity',
      description: 'Both roles see spending and requests',
    },
  ],

  process: [
    {
      title: 'Designing for two audiences',
      description:
        'I mapped separate parent and teen journeys in Figma, focusing on making spending, requests, and approvals straightforward for both audiences.',
    },
    {
      title: 'Building the experience',
      description:
        'We implemented role-based mobile screens using React Native and Expo and integrated a banking API to simulate financial actions. I refined the frontend layouts and interactions.',
    },
  ],

  artifacts: [
    {
      type: 'image',
      title: 'Final Product',
      src: 'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/add2f956-01de-45b4-a884-39d0b643613a_rw_1920.png?h=9d4a7c5a8fdba870005e9de7d22e48e5',
    },
  ],

  metrics: [
    {
      value: '2',
      label: 'Parent and teen experiences',
    },
    {
      value: '3 days',
      label: 'Bitcamp Hackathon',
    },
  ],

  outcomeTitle: 'What We Built',

  outcome:
    'A working hackathon prototype with separate parent and teen experiences, spending logs, and a request-and-approval flow connected to simulated banking actions.',

  reflection:
  'Working on TrustFund taught me how to balance clarity, trust, and independence when designing financial tools. As my first web app, it was my first time tackling heavy frontend work and connecting it with a backend. We didn\'t finish it, but seeing an app I built on my own phone was honestly so cool.',

  next:
    'Improve authentication and data persistence, introduce notifications, and validate the experience with families.',
};

export function ProjectTrustFund() {
  return <ProductCaseStudy project={project} />;
}