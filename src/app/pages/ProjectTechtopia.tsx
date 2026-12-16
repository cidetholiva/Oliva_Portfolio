import {
  ProductCaseStudy,
  type ProductCaseStudyData,
} from '../components/ProductCaseStudy';

const project: ProductCaseStudyData = {
  title: 'Techtopia',

  summary:
    'A game-based learning platform designed to help Tech Turn Up students stay connected and continue building skills after summer programming.',

  heroImage:
    'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/69a96594-851e-48e7-a30c-e5938fd24c8c_rw_1920.png?h=18122c1ed797b568d0a55ae73ce97692',

  role: 'Game Ideation & Prototyping · UX Hackathon Team',

  timeline: 'March 2026 · UX Hackathon',

  tools: [
    'Canva',
    'Adobe Photoshop',
    'Adobe Illustrator',
  ],

  tags: [
    'Product Design',
    'Game Design',
    'UI/UX',
    'Education',
  ],

  links: [
    {
      label: 'Final Deliverable',
      href: 'https://www.canva.com/design/DAHd3t_H-Zc/HOTVHPoj2Mcf66eyvsXbew/view',
    },
    {
      label: 'Tech Turn Up',
      href: 'https://www.techturnup.com/mission',
    },
  ],

  problem:
    'Tech Turn Up is a Washington, DC nonprofit offering accessible technology and arts education. Our hackathon challenge was to keep students engaged after their summer programming ended.',

  solution:
    'We designed Techtopia, a map-based world where students reconnect with peers, revisit their skills, and discover new topics through creative team challenges.',

  reframe: {
    beforeLabel: 'One-time participation',
    before: 'Learning ends with the program',
    afterLabel: 'Ongoing connection',
    after: 'Keep building together after summer',
  },

  flow: [
    {
      title: 'Create a character',
      description: 'Students personalize their identity',
    },
    {
      title: 'Explore the map',
      description: 'Choose a learning area and join a team',
    },
    {
      title: 'Complete a quest',
      description: 'Use skills to solve creative challenges together',
    },
  ],

  process: [
    {
      title: 'Understanding student motivation',
      description:
        'Our research highlighted gamification, creative learning, and group activities. We organized the map around seven learning categories, including coding, UI/UX, AI, robotics, and entrepreneurship.',
    },
    {
      title: 'Game ideation & prototyping',
      description:
        'My role focused on creating and prototyping games that turn learning objectives into playful challenges. These included Coding Mama, UXhibit, and Pitch Tank.',
    },
    {
      title: 'Encouraging collaboration',
      description:
        'We reconsidered competitive leaderboards to avoid discouraging students who fall behind. Weekly challenges and age-based matchmaking encourage students to return and collaborate.',
    },
    {
      title: 'Designing a supportive environment',
      description:
        'We considered parents and facilitators as secondary users and proposed positive-language safeguards and reminders to take breaks.',
    },
  ],

  artifacts: [
    {
      type: 'embed',
      title: 'Final Hackathon Deliverable',
      src: 'https://www.canva.com/design/DAHd3t_H-Zc/HOTVHPoj2Mcf66eyvsXbew/view?embed',
    },
  ],

  metrics: [
    {
      value: '2nd',
      label: 'Place at the UX hackathon',
    },
    {
      value: '7',
      label: 'Learning categories',
    },
  ],

  outcomeTitle: 'What We Built',

  outcome:
    'Our team earned second place for a prototype that combines skills practice, peer collaboration, and playful challenges. The concept was designed to keep students engaged beyond their summer program.',

  reflection:
    'I enjoyed translating learning objectives into game mechanics and considering how students could feel motivated without being pressured to compete.',

  next:
    'Test the games with students and facilitators, refine accessibility and safety, and explore how participation could be measured throughout the year.',
};

export function ProjectTechtopia() {
  return <ProductCaseStudy project={project} />;
}