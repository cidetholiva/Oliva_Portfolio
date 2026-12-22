import { ExternalLink } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ProjectTools } from '../components/ProjectTools';
import {
  BackToMyWork,
  ProjectNavigation,
} from '../components/ProjectNavigation';

const heroImage =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/6fb5b607-08dd-4641-b8ef-71720519ab91_rw_1200.png?h=1cd997c6d1c2e76f9eb5c56eaa68607c';

const personasImage =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/6894c39e-39bf-4289-be7b-822a301ee3f1_rw_1200.png?h=3b9772964dde5f29583df5b719c8476b';

const wireframesImage =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/5d7a85f6-17bd-4f94-a0dd-1bc907d542c7_rw_1200.png?h=e3cad50478ed5d13b50db838504c9319';

const comparisonUrl =
  'https://www.canva.com/design/DAHeaqMLA6A/vsBk7wdXTyOc1VGVovY6Yg/view';

const gradientText =
  'bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent';

const glass =
  'bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/50 dark:border-white/10 rounded-3xl';

const heading =
  'text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-5';

const paragraph =
  'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const pinkButton =
  'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-500/25 hover:scale-105 transition-all duration-300';

/* Research Findings */

const strengths = [
  'Concise program overview',
  'Valuable existing content',
  'Readable color scheme',
  'Strong partner visibility',
];

const issues = [
  'Limited navigation structure',
  'Overwhelming content density',
  'Overuse of expandable panels',
  'Lack of a distinct identity',
  'Excessive scrolling',
];

/* Recommendations */

const recommendations = [
  {
    title: 'Refine the chatbot',
    description:
      'Replace the placeholder AI button with a more visually inviting, personalized chatbot experience.',
  },
  {
    title: 'Replace placeholder content',
    description:
      'Work with iConsultancy to replace layout filler with accurate program information.',
  },
  {
    title: 'Incorporate more client feedback',
    description:
      'Add partner testimonials alongside student case studies to demonstrate the value of their work.',
  },
  {
    title: 'Keep the site up to date',
    description:
      'Establish a process for regularly adding current team projects and program updates.',
  },
];

export function ProjectiConsultancy() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Back Navigation */}

        <BackToMyWork className="inline-flex items-center gap-2 px-5 py-3 mb-8 rounded-full bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-800 dark:text-white hover:bg-white/80 dark:hover:bg-white/20 transition-colors" />

        {/* Project Introduction */}

        <div className="mb-8">

          <h1
            className={`text-5xl md:text-6xl font-bold tracking-tight mb-4 ${gradientText}`}
          >
            iConsultancy
          </h1>

          <p className={`${paragraph} mb-6`}>
            A dedicated website redesign connecting UMD students with
            organizations through real-world consulting projects.
          </p>

          <div className="flex flex-wrap items-center gap-3">

            {[
              'UI/UX',
              'User Research',
              'Accessibility',
              'Information Architecture',
            ].map(tag => (

              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-rose-400/15 text-rose-600 dark:text-rose-300 text-sm"
              >
                {tag}
              </span>

            ))}

            <a
              href="https://numerous-skills-295253-70ff41a48.framer.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={pinkButton}
            >
              <ExternalLink size={17} aria-hidden="true" />
              View Prototype
            </a>

          </div>

        </div>

        {/* Cover Image */}

        <div className="rounded-3xl overflow-hidden mb-8 shadow-lg">

          <ImageWithFallback
            src={heroImage}
            alt="iConsultancy redesigned website"
            className="block w-full h-auto"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />

        </div>

        {/* Project Information */}

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.65fr_1.5fr] gap-5 mb-12">

          <div className={`${glass} p-6`}>

            <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
              My Role
            </h2>

            <p className="text-base md:text-lg font-medium text-gray-900 dark:text-white">
              UX Researcher & Designer
            </p>

          </div>

          <div className={`${glass} p-6`}>

            <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
              Timeline
            </h2>

            <p className="text-base md:text-lg font-medium text-gray-900 dark:text-white">
              January–May 2025
            </p>

          </div>

          <div className={`${glass} p-6 relative z-10`}>

            <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
              Tools & Technologies
            </h2>

            <ProjectTools
              tools={[
                'Figma',
                'Framer',
                'Miro',
                'Jira',
              ]}
            />

          </div>

        </div>

        {/* Main Case Study */}

        <div className="space-y-14">

          {/* Client Background */}

          <section>

            <h2 className={heading}>
              Client Background
            </h2>

            <p className={paragraph}>
              UMD’s iConsultancy bridges classroom learning and professional
              practice by connecting students with organizations facing real-world
              information challenges. Projects span UX/UI design, data science
              and information management, giving students hands-on experience
              while delivering useful insights to partners.
            </p>

          </section>

          {/* Problem & Approach */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <section className={`${glass} p-7`}>

              <h2
                className={`text-2xl md:text-3xl font-bold mb-4 ${gradientText}`}
              >
                The Problem
              </h2>

              <p className={paragraph}>
                The program relied on a single university webpage. Dense content,
                limited navigation and a lack of distinct identity made it
                difficult for prospective partners to discover past projects
                and understand how to get involved.
              </p>

            </section>

            <section className={`${glass} p-7`}>

              <h2
                className={`text-2xl md:text-3xl font-bold mb-4 ${gradientText}`}
              >
                Our Approach
              </h2>

              <p className={paragraph}>
                Design a dedicated website that showcases capstone work, improves
                navigation and accessibility, and creates a clearer path for
                prospective partners to connect with the program.
              </p>

            </section>

          </div>

          {/* Research Findings */}

          <section>

            <h2 className={heading}>
              Research Findings
            </h2>

            <p className={`${paragraph} mb-6`}>
              We evaluated the existing webpage to identify what was working
              and what needed to change.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div className={`${glass} p-7`}>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  What worked
                </h3>

                <ul className={`list-disc pl-5 space-y-2 ${paragraph}`}>

                  {strengths.map(item => (
                    <li key={item}>{item}</li>
                  ))}

                </ul>

              </div>

              <div className={`${glass} p-7`}>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  What needed improvement
                </h3>

                <ul className={`list-disc pl-5 space-y-2 ${paragraph}`}>

                  {issues.map(item => (
                    <li key={item}>{item}</li>
                  ))}

                </ul>

              </div>

            </div>

          </section>

          {/* User Personas */}

          <section>

            <h2 className={heading}>
              User Personas
            </h2>

            <p className={`${paragraph} mb-5`}>
              We developed four personas representing prospective clients,
              program coordinators, project mentors and capstone students.
              Their needs helped us prioritize clearer onboarding, project
              examples and access to resources.
            </p>

            <ImageWithFallback
              src={personasImage}
              alt="Four iConsultancy personas: Sam, the executive director; John, the program coordinator; Dr. Park, the project mentor; and Alex, the capstone student."
              className="block w-full h-auto"
              loading="lazy"
              decoding="async"
            />

          </section>

          {/* Low-Fidelity Wireframes */}

          <section>

            <h2 className={heading}>
              Low-Fidelity Wireframes
            </h2>

            <p className={`${paragraph} mb-5`}>
              We reorganized the navigation, separated dense content into
              focused pages and prioritized information for potential partners.
              The sketches guided our transition into Figma and Framer.
            </p>

            <ImageWithFallback
              src={wireframesImage}
              alt="Early wireframes showing the revised homepage, about, services, capstone, testimonials and contact pages."
              className="block w-full h-auto"
              loading="lazy"
              decoding="async"
            />

          </section>

          {/* Old Website vs Redesign */}

          <section>

            <h2 className={heading}>
              Before & After
            </h2>

            <p className={`${paragraph} mb-5`}>
              Explore the original university webpage alongside our proposed
              website redesign.
            </p>

            <div className="rounded-2xl overflow-hidden shadow-lg">

              <iframe
                src={`${comparisonUrl}?embed`}
                title="iConsultancy original website and redesign comparison"
                loading="lazy"
                className="block w-full aspect-video border-0"
                allow="fullscreen"
                allowFullScreen
              />

            </div>

          </section>

          {/* Outcome */}

          <section>

            <h2 className={heading}>
              What We Built
            </h2>

            <p className={paragraph}>
              A working website prototype with clearer navigation, dedicated
              sections for services and student work, and a more direct path
              for potential partners to learn about the program and get involved.
              The prototype is not a deployed replacement for the university site.
            </p>

          </section>

          {/* Reflection */}

          <section className="border-t border-gray-900/10 dark:border-white/10 pt-8">

            <h2 className={heading}>
              Reflection
            </h2>

            <p className={paragraph}>
              Designing for four distinct audiences showed me that information
              architecture matters as much as visual design. Rather than adding
              more content, we needed to make the existing information easier
              to find, understand and act on.
            </p>

          </section>

          {/* Next Steps */}

          <section>

            <h2 className={heading}>
              What's Next?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {recommendations.map(item => (

                <div
                  key={item.title}
                  className={`${glass} p-6`}
                >

                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {item.title}
                  </h3>

                  <p className={paragraph}>
                    {item.description}
                  </p>

                </div>

              ))}

            </div>

          </section>

        </div>

        {/* Project Navigation */}

        <ProjectNavigation />

      </div>

    </main>
  );
}