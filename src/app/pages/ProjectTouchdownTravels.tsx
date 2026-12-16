import {
  ProductCaseStudy,
  type ProductCaseStudyData,
} from '../components/ProductCaseStudy';

const project: ProductCaseStudyData = {
  title: 'Touchdown Travels',

  summary:
    'A mobile travel planning and booking concept that brings trip research, itineraries, and reservations together.',

  heroImage:
    'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/e047b9b8-732d-42e0-af84-98fa429fc583_rw_1920.png?h=1b3f873a19ad72f028edd25692310ac5',

  role: 'Product Designer & UX Researcher',

  timeline: '2024 · 4 months',

  tools: ['Canva'],

  tags: [
    'Product Design',
    'UI/UX',
    'Mobile Design',
    'Travel',
  ],

  problem:
    'Planning a trip often means switching between websites, booking tools, and notes. Keeping all of that information organized can become overwhelming.',

  solution:
    'I designed a mobile-first concept that brings destination discovery, booking, and itinerary planning into one experience.',

  reframe: {
    beforeLabel: 'Fragmented planning',
    before: 'Switch between planning tools',
    afterLabel: 'Connected planning',
    after: 'Keep the trip in one place',
  },

  flow: [
    {
      title: 'Discover destinations',
      description: 'Browse and explore options',
    },
    {
      title: 'Plan the trip',
      description: 'Organize activities and reservations',
    },
    {
      title: 'Manage the itinerary',
      description: 'Find trip details on the go',
    },
  ],

  process: [
    {
      title: 'Mapping the experience',
      description:
        'I explored common travel planning journeys and organized the main tasks around discovery, filtering, booking, and itinerary management.',
    },
    {
      title: 'Creating the visual concept',
      description:
        'I created high-fidelity screens and prototype flows in Canva, using a warm visual style and clear hierarchy to make complex travel information approachable.',
    },
  ],

  artifacts: [
    {
      type: 'embed',
      title: 'Final Design Deliverable',
      src: 'https://www.canva.com/design/DAGHw9Pbe-w/LNKOOZygZltGCq0YRndh-w/view?embed',
    },
  ],

  outcome:
    'The final deliverable is a set of high-fidelity mobile mockups and prototype flows that communicate the experience and provide a starting point for development.',

  reflection:
    'This project helped me practice balancing visual appeal with practical navigation and information hierarchy.',

  next:
    'Build an interactive implementation and test the planning and booking flows with travelers.',
};

export function ProjectTouchdownTravels() {
  return <ProductCaseStudy project={project} />;
}