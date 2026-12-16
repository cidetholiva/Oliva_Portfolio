import {
  ProductCaseStudy,
  type ProductCaseStudyData,
} from '../components/ProductCaseStudy';

const project: ProductCaseStudyData = {
  title: 'CLARITY — CTIS, Inc.',

  summary:
    'An AI-enabled clinical trial protocol review platform that brings submissions, reviewer assignments, deadlines, and decisions into one workspace.',

  heroImage:
    'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/d72214d6-0221-4f0e-b537-4992f2e99701_rw_1920.png?h=df855b08742303062c56cc0b175cc102',

  role: 'Lead UI/UX Designer & Frontend Developer',

  timeline: 'January 2026 – Present',

  tools: [
    'Figma',
    'React',
    'Vite',
  ],

  tags: [
    'Product Design',
    'UI/UX',
    'Frontend',
    'AI',
    'Health Tech',
  ],

  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/cidetholiva/CTIS_',
      github: true,
    },
    {
      label: 'Live Demo',
      href: 'https://ctis.vercel.app/',
    },
  ],

  problem:
    'CTIS coordinated clinical trial protocol reviews across email, Teams, and SharePoint. Reviewers had to track document versions, deadlines, and handoffs across multiple tools.',

  solution:
    'Our team built a centralized workspace with role-based dashboards, sequential reviews, and AI-assisted document analysis. Reviewers retain control of findings and decisions.',

  reframe: {
    beforeLabel: 'Disconnected tools',
    before: 'Track each review across emails and files',
    afterLabel: 'Centralized workspace',
    after: 'Follow every stage in one study record',
  },

  flow: [
    {
      title: 'Submit',
      description:
        'Investigator submits a letter of intent and protocol.',
    },
    {
      title: 'Review',
      description:
        'Assigned reviewers assess the protocol in sequence.',
    },
    {
      title: 'Decide',
      description:
        'Sponsor approves the study or requests revisions.',
    },
  ],

  process: [
    {
      title: 'Understanding the workflow',
      description:
        'I worked with developers and client stakeholders to map six user roles, responsibilities, and review handoffs.',
    },
    {
      title: 'Designing the workspace',
      description:
        'I led the UI/UX design and frontend development of role-specific dashboards, submission forms, and review interfaces using Figma, React, and Vite.',
    },
    {
      title: 'Designing for human oversight',
      description:
        'I developed interfaces that surfaced document-analysis findings, allowing reviewers to accept, edit, or dismiss them before recording a decision.',
    },
    {
      title: 'Iterating with the client',
      description:
        'Our team worked through seven Agile sprints, using weekly client feedback and regression testing to refine deadlines, permissions, and workflow transitions.',
    },
  ],

  artifacts: [

    {
      type: 'gallery',
      title: 'Role-Based Review Workflow',

      images: [
        {
          src: 'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/b4b0bf26-9023-4f06-b127-ecb2c65b6c05_rw_1200.png?h=f38d9354d614925bfd2f059f9824c8b3',
          alt: 'CLARITY Scientific Reviewer interface',
        },
        {
          src: 'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/6ad6ab9d-88bb-4f15-b483-51edff384921_rw_1200.png?h=59c75adf6670becc3c2b6f5ee61bb172',
          alt: 'CLARITY Sponsor Approval interface',
        },
      ],
    },

    {
      type: 'gallery',
      title: 'AI-Assisted Protocol Review',

      images: [
        {
          src: 'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/abbca6a9-c99c-4dda-bc15-2de9f551e41c_rw_1920.png?h=d4721f5246bcb2cf8538e09866ccc59d',
          alt: 'AI-assisted sample size justification review',
        },
        {
          src: 'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/298943ed-e0a7-4aa7-9586-b6670852d290_rw_1200.png?h=2a598b4ab787cebf14199d1f0bae6a99',
          alt: 'AI-assisted safety monitoring review',
        },
      ],
    },

    {
      type: 'embed',
      title: 'Final Presentation',

      src: 'https://www.canva.com/design/DAHd4LMIZuM/EbBgkYz7nSDW810pct-0HA/view?embed',
    },

  ],

  metrics: [
    {
      value: '6',
      label: 'Role-based dashboards',
    },
    {
      value: '30',
      label: 'Automated tests passed',
    },
    {
      value: '1',
      label: 'Complete simulated review cycle',
    },
  ],

  outcomeTitle: 'What We Built',

  outcome:
    'The prototype demonstrated a complete fictional study review, from letter of intent through sponsor approval. It retained both versions of the protocol and passed 30 automated tests covering stage order, file validation, access controls, and audit integrity.',

  reflection:
    'Working with CTIS over the past year taught me how to design for complex workflows while balancing user needs, technical constraints, and client expectations.',

  next:
    'Conduct a CTIS-hosted pilot, gather feedback from reviewers, measure improvements in review efficiency, and refine the platform for deployment.',
};

export function ProjectClarity() {
  return <ProductCaseStudy project={project} />;
}