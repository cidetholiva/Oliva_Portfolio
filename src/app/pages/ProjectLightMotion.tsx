import {
  ProductCaseStudy,
  type ProductCaseStudyData,
} from '../components/ProductCaseStudy';


const project: ProductCaseStudyData = {

  title: 'Gymify AR',

  summary:
    'An AR fitness prototype that makes solo workouts feel more social through shared virtual workout experiences.',

  heroImage:
    'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/b54951f0-6e77-4276-a18e-6e8261cab228_rw_1920.png?h=4fbc19c9d7586a4af5c0c40236c9a694',

  role:
    'Designer & Prototyper',

  timeline:
    'December 2025 · 1 week',

  tools: [
    'JavaScript',
    'MediaPipe',
    'Figma Make',
    'Vercel',
  ],

  tags: [
    'Product Design',
    'AR',
    'Interaction Design',
    'Fitness',
  ],


  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/cidetholiva/GymifyAR_',
      github: true,
    },
    {
      label: 'Live Demo',
      href: 'https://gymify-ar.vercel.app/',
    },
  ],


  problem:
    'Working out alone can feel less motivating, especially when friends and family live far away. I wanted to explore how social presence could make exercise feel more engaging.',

  solution:
    'I prototyped an AR workout experience that uses recorded movement to create an AR workout buddy, allowing people to imagine exercising alongside someone else in their own space.',


  reframe: {

    beforeLabel:
      'Solo exercise',

    before:
      'Follow a workout alone',

    afterLabel:
      'Social presence',

    after:
      'Work out alongside someone',

  },


  flow: [
    {
      title: 'Choose a workout',
      description:
        'Select the activity',
    },
    {
      title: 'Track movement',
      description:
        'Capture pose data with the camera',
    },
    {
      title: 'Replay the movement',
      description:
        'View an AR workout buddy',
    },
  ],


  process: [
    {
      title: 'Exploring social presence',

      description:
        'I designed the main workout flow around a simple camera-based interaction to reduce barriers to using the prototype.',
    },
    {
      title: 'Prototyping the AR interaction',

      description:
        'I experimented with MediaPipe Pose, JavaScript, and recorded motion data to replay a simplified human figure over a camera feed.',
    },
  ],


  artifacts: [
    {
      type: 'embed',

      title: 'Final Prototype',

      src: 'https://www.youtube.com/embed/d_tNHaiYssI',

      caption:
        'A walkthrough of the Gymify AR prototype.',
    },
  ],


  outcome:
    'The prototype demonstrates a live camera feed, an AR overlay, and the core workout interaction. Sharing libraries and multiplayer features are future concepts, not released features.',


  reflection:
    'Gymify AR pushed me to think about how movement, social connection, and interface design can work together in immersive experiences.',


  next:
    'Explore workout recording libraries, real-time statistics, and asynchronous social challenges.',

};


export function ProjectLightMotion() {
  return <ProductCaseStudy project={project} />;
}