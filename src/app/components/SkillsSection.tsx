import { useState } from 'react';
import { archiveProjects } from '../data/projects';

const icons8 = 'https://img.icons8.com/3d-fluency/96';
const iconify = 'https://api.iconify.design';

export const skillCategories = [
  'Design',
  'SDE',
  'Immersive',
  'Data',
] as const;

export type SkillCategory = typeof skillCategories[number];

type Skill = {
  name: string;
  images: string[];
  projects: string[];
};

const skills: Record<SkillCategory, Skill[]> = {
  Design: [
    {
      name: 'Figma',
      images: [
        `${iconify}/skill-icons/figma-dark.svg`,
      ],
      projects: [
        'majordecisions',
        'convers8',
        'iconsultancy',
        'trustfund',
        'lightmotion',
      ],
    },
    {
      name: 'Adobe Illustrator',
      images: [
        `${icons8}/adobe-illustrator.png`,
        `${iconify}/skill-icons/illustrator.svg`,
      ],
      projects: ['animation'],
    },
    {
      name: 'Canva',
      images: [
        `${iconify}/simple-icons/canva.svg?color=%2300C4CC`,
      ],
      projects: [
        'majordecisions',
        'touchdowntravels',
        'arcityexplorer',
      ],
    },
    {
      name: 'Procreate',
      images: [
        'https://dezigma.com/files/logos/procreate/icon.png',
      ],
      projects: [
        'majordecisions',
        'animation',
      ],
    },
    {
      name: 'Framer',
      images: [
        `${iconify}/logos/framer.svg`,
      ],
      projects: ['iconsultancy'],
    },
  ],

  SDE: [
    {
      name: 'React / React Native',
      images: [
        `${iconify}/skill-icons/react-dark.svg`,
      ],
      projects: [
        'majordecisions',
        'convers8',
        'trustfund',
      ],
    },
    {
      name: 'JavaScript',
      images: [
        `${iconify}/skill-icons/javascript.svg`,
      ],
      projects: [
        'majordecisions',
        'trustfund',
        'lightmotion',
        'p5js',
      ],
    },
    {
      name: 'TypeScript',
      images: [
        `${iconify}/skill-icons/typescript.svg`,
      ],
      projects: [
        'convers8',
        'trustfund',
      ],
    },
    {
      name: 'Tailwind CSS',
      images: [
        `${iconify}/skill-icons/tailwindcss-dark.svg`,
      ],
      projects: [
        'majordecisions',
        'convers8',
      ],
    },
    {
      name: 'Supabase',
      images: [
        `${iconify}/skill-icons/supabase-dark.svg`,
      ],
      projects: ['majordecisions'],
    },
  ],

  Immersive: [
    {
      name: 'Unity',
      images: [
        `${iconify}/skill-icons/unity-dark.svg`,
      ],
      projects: [
        'vrmeditation',
        'arcityexplorer',
        'dreamscape',
      ],
    },
    {
      name: 'Blender',
      images: [
        `${icons8}/blender-d.png`,
        `${iconify}/skill-icons/blender-dark.svg`,
      ],
      projects: [
        'snaplens',
        'vrmeditation',
        'dreamscape',
      ],
    },
    {
      name: 'C#',
      images: [
        `${iconify}/skill-icons/cs.svg`,
      ],
      projects: [
        'arcityexplorer',
        'dreamscape',
      ],
    },
    {
      name: 'p5.js',
      images: [
        `${iconify}/skill-icons/p5js.svg`,
      ],
      projects: ['p5js'],
    },
    {
      name: 'Snapchat Lens Studio',
      images: [
        `${iconify}/simple-icons/snapchat.svg?color=%23D6B700`,
      ],
      projects: ['snaplens'],
    },
  ],

  Data: [
    {
      name: 'Python',
      images: [
        `${icons8}/python.png`,
        `${iconify}/skill-icons/python-dark.svg`,
      ],
      projects: ['beats'],
    },
    {
      name: 'SQL',
      images: [
        `${iconify}/lucide/database.svg?color=%23AD245C`,
      ],
      projects: [
        'beats',
        'academic',
      ],
    },
    {
      name: 'Tableau',
      images: [
        `${iconify}/logos/tableau-icon.svg`,
      ],
      projects: [
        'beats',
        'academic',
      ],
    },
    {
      name: 'R',
      images: [
        `${iconify}/skill-icons/r-dark.svg`,
      ],
      projects: ['academic'],
    },
  ],
};

/* Match skills to existing portfolio projects */
function getProjects(skill: Skill) {
  return archiveProjects.filter((project) =>
    skill.projects.includes(project.id)
  );
}

/* Consistent scale across all categories */
const maxProjects = Math.max(
  1,
  ...Object.values(skills)
    .flat()
    .map((skill) => getProjects(skill).length)
);

/* Application Logo */
function SkillIcon({ skill }: { skill: Skill }) {
  const [imageIndex, setImageIndex] = useState(0);

  if (imageIndex >= skill.images.length) {
    return <div className="w-10 h-10 shrink-0" />;
  }

  return (
    <img
      src={skill.images[imageIndex]}
      alt=""
      aria-hidden="true"
      draggable={false}
      onError={() =>
        setImageIndex((previous) => previous + 1)
      }
      className="w-10 h-10 object-contain shrink-0 drop-shadow-md transition-transform duration-300 group-hover:scale-110"
    />
  );
}

/* Individual Skill Row */
function SkillRow({
  skill,
  index,
}: {
  skill: Skill;
  index: number;
}) {
  const projects = getProjects(skill);
  const count = projects.length;
  const percentage = (count / maxProjects) * 100;

  return (
    <div
      className="group flex items-center gap-4 w-full"
      title={
        projects.length
          ? projects.map((project) => project.title).join(', ')
          : undefined
      }
    >

      {/* Tool Logo */}
      <SkillIcon skill={skill} />

      <div className="flex-1 min-w-0">

        {/* Skill Name and Project Count */}
        <div className="flex items-center justify-between gap-3 mb-2">

          <span className="text-sm font-medium text-gray-800 dark:text-gray-100">
            {skill.name}
          </span>

          <span className="text-xs text-gray-600 dark:text-gray-400 whitespace-nowrap">
            {count} {count === 1 ? 'project' : 'projects'}
          </span>

        </div>

        {/* Progress Bar Background */}
        <div
          aria-hidden="true"
          className="relative w-full h-2.5 rounded-full overflow-hidden bg-rose-200/40 dark:bg-white/10"
        >

          {/* Animated Gradient Bar */}
          <div
            className="portfolio-skill-bar h-full rounded-full bg-gradient-to-r from-rose-500 to-pink-500"
            style={{
              width: `${percentage}%`,
              animationDelay: `${index * 100}ms`,
            }}
          />

        </div>

      </div>

    </div>
  );
}

interface SkillsSectionProps {
  category: SkillCategory;
}

/* Main Skills Section */
export function SkillsSection({
  category,
}: SkillsSectionProps) {
  return (
    <div className="portfolio-skills-panel flex flex-col justify-center w-full h-full py-2">

      {/* Skills List */}
      <div className="space-y-3 w-full">

        {skills[category].map((skill, index) => (
          <SkillRow
            key={skill.name}
            skill={skill}
            index={index}
          />
        ))}

      </div>

      {/* Motion Styling */}
      <style>{`
        @keyframes portfolio-bar-fill {
          from {
            transform: scaleX(0);
            opacity: 0;
          }

          to {
            transform: scaleX(1);
            opacity: 1;
          }
        }

        @keyframes portfolio-panel-enter {
          from {
            opacity: 0;
            transform: translateY(5px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .portfolio-skill-bar {
          transform-origin: left center;
          box-shadow: none;

          animation: portfolio-bar-fill
            1.1s cubic-bezier(0.22, 1, 0.36, 1)
            both;
        }

        .portfolio-skills-panel {
          animation: portfolio-panel-enter
            0.35s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .portfolio-skill-bar,
          .portfolio-skills-panel {
            animation: none;
          }
        }
      `}</style>

    </div>
  );
}