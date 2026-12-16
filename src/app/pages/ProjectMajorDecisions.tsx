import { Link } from 'react-router-dom';

import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
} from 'lucide-react';

import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ProjectTools } from '../components/ProjectTools';
import { ProjectNavigation } from '../components/ProjectNavigation';


const heroImage =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/5ddb514c-6763-47b2-b427-43b30c04e368_rw_1920.png?h=dc55af7e63875ebd0d8d1a11fa952d4c';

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

const secondaryButton =
  'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-800 dark:text-white hover:scale-105 transition-all duration-300';


const tags = [
  'Product Design',
  'UI/UX',
  'User Research',
  'Web Development',
];


const tools = [
  'Figma',
  'Canva',
  'Procreate',
  'React',
  'Tailwind CSS',
  'Supabase',
  'Vite',
  'Vercel',
];


const metrics = [
  {
    value: '1,000+',
    label: 'Careers to explore',
  },
  {
    value: '2',
    label: 'External APIs integrated',
  },
  {
    value: 'Live',
    label: 'Deployed web application',
  },
];


export function ProjectMajorDecisions() {
  return (
    <section className="min-h-screen pt-32 pb-20 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Back Button */}

        <Link
          to="/#work"
          className={`${secondaryButton} mb-8`}
        >
          <ArrowLeft size={18} />
          Back to My Work
        </Link>


        {/* Project Introduction */}

        <div className="mb-8">

          <h1
            className={`text-5xl md:text-6xl font-bold tracking-tight mb-4 ${gradientText}`}
          >
            Major Decisions
          </h1>

          <p className={`${paragraph} mb-6`}>
            A full-stack web application that helps students find
            majors and courses based on the careers they want to pursue.
          </p>

          <div className="flex flex-wrap items-center gap-3">

            {tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-rose-400/15 text-rose-600 dark:text-rose-300 text-sm"
              >
                {tag}
              </span>
            ))}

            <a
              href="https://github.com/cidetholiva/major-decisions"
              target="_blank"
              rel="noopener noreferrer"
              className={pinkButton}
            >
              <Github size={17} />
              GitHub
            </a>

            <a
              href="https://major-decisions.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={pinkButton}
            >
              <ExternalLink size={17} />
              Live Demo
            </a>

          </div>

        </div>


        {/* Cover Image */}

        <div className="rounded-3xl overflow-hidden mb-8 shadow-lg">

          <ImageWithFallback
            src={heroImage}
            alt="Major Decisions website homepage"
            className="w-full aspect-video object-cover"
          />

        </div>


        {/* Project Information */}

        <div className="grid grid-cols-1 md:grid-cols-[1fr_0.65fr_1.5fr] gap-5 mb-12">

          {/* Role */}

          <div className={`${glass} p-6`}>

            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
              My Role
            </h3>

            <p className="text-base md:text-lg font-medium text-gray-900 dark:text-white leading-relaxed">
              UX/UI Designer & Full-Stack Developer
            </p>

          </div>


          {/* Timeline */}

          <div className={`${glass} p-6`}>

            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
              Timeline
            </h3>

            <p className="text-base md:text-lg font-medium text-gray-900 dark:text-white">
              October – December 2025
            </p>

          </div>


          {/* Tools & Technologies */}

          <div className={`${glass} p-6 relative z-10`}>

            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
              Tools & Technologies
            </h3>

            <ProjectTools tools={tools} />

          </div>

        </div>


        {/* Main Case Study */}

        <div className="space-y-14">

          {/* Problem & Solution */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div className={`${glass} p-7`}>

              <h2
                className={`text-2xl md:text-3xl font-bold mb-4 ${gradientText}`}
              >
                The Problem
              </h2>

              <p className={paragraph}>
                Choosing a major can feel overwhelming, especially
                when you're unsure how it connects to the career you
                want. Students often have to look through multiple
                resources to figure out which path makes sense for them.
              </p>

            </div>


            <div className={`${glass} p-7`}>

              <h2
                className={`text-2xl md:text-3xl font-bold mb-4 ${gradientText}`}
              >
                The Solution
              </h2>

              <p className={paragraph}>
                I wanted to make it easier for UMD students to start
                with a career they're interested in and work backward
                to find relevant skills, majors, and courses.
              </p>

            </div>

          </div>


          {/* Design Reframe */}

          <section>

            <h2 className={heading}>
              Rethinking the question
            </h2>

            <div className="rounded-3xl bg-gradient-to-r from-rose-400/10 to-pink-400/10 border border-rose-300/20 dark:border-pink-400/20 p-7 md:p-10">

              <div className="grid grid-cols-1 md:grid-cols-[1fr_48px_1fr] items-center gap-5">

                <div className="text-center md:text-left">

                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                    Major-first approach
                  </p>

                  <h3 className="text-2xl font-semibold leading-snug text-gray-800 dark:text-white">
                    What should I major in?
                  </h3>

                </div>


                <div className="flex justify-center text-rose-500">

                  <ArrowRight
                    size={30}
                    className="rotate-90 md:rotate-0"
                  />

                </div>


                <div className="text-center md:text-left">

                  <p className="text-sm text-rose-600 dark:text-rose-300 mb-3">
                    Career-first approach
                  </p>

                  <h3
                    className={`text-2xl font-semibold leading-snug ${gradientText}`}
                  >
                    What career interests me?
                  </h3>

                </div>

              </div>

            </div>

          </section>


          {/* User Flow */}

          <section>

            <h2 className={heading}>
              How it works
            </h2>

            <div className="flex flex-col md:flex-row items-stretch gap-4">

              <div className={`${glass} flex-1 p-6 text-center flex flex-col justify-center`}>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Explore careers
                </h3>

                <p className="text-base text-gray-600 dark:text-gray-400">
                  Search interests and job titles
                </p>

              </div>


              <div className="flex items-center justify-center text-rose-500">

                <ArrowRight
                  size={25}
                  className="rotate-90 md:rotate-0"
                />

              </div>


              <div className={`${glass} flex-1 p-6 text-center flex flex-col justify-center`}>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Discover skills
                </h3>

                <p className="text-base text-gray-600 dark:text-gray-400">
                  Explore career requirements
                </p>

              </div>


              <div className="flex items-center justify-center text-rose-500">

                <ArrowRight
                  size={25}
                  className="rotate-90 md:rotate-0"
                />

              </div>


              <div className="flex-1 rounded-3xl bg-rose-400/15 dark:bg-rose-400/10 border border-rose-300/30 p-6 text-center flex flex-col justify-center">

                <h3 className="text-xl font-semibold text-rose-600 dark:text-rose-300 mb-2">
                  Find academic options
                </h3>

                <p className="text-base text-gray-700 dark:text-gray-300">
                  Relevant UMD majors and courses
                </p>

              </div>

            </div>

          </section>


          {/* Design Process */}

          <section>

            <h2 className={heading}>
              Design Process
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">

              <div>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Exploring the experience
                </h3>

                <p className={paragraph}>
                  I started by looking at how students explore career
                  and academic options. From there, I sketched out
                  different ways to organize the information without
                  overwhelming users.
                </p>

              </div>


              <div>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Bringing it to life
                </h3>

                <p className={paragraph}>
                  I turned my initial wireframes into a working web
                  application, refining the search, filters, and
                  navigation as I integrated real career and course data.
                </p>

              </div>

            </div>


            <div className="rounded-2xl overflow-hidden shadow-lg">

              <iframe
                loading="lazy"
                src="https://www.canva.com/design/DAG_v3dBHgE/XKqPSodQznTBhwyplztUWQ/view?embed"
                className="w-full aspect-video border-0"
                title="Major Decisions Wireframes"
                allowFullScreen
                allow="fullscreen"
              />

            </div>


          </section>


          {/* Final Product */}

          <section>

            <h2 className={heading}>
              Final Product
            </h2>

            <div className="rounded-2xl overflow-hidden shadow-lg">

              <iframe
                src="https://www.youtube.com/embed/1jx_7iQbWgw"
                className="w-full aspect-video border-0"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="Major Decisions Demo Video"
              />

            </div>


          </section>


          {/* Outcome */}

          <section>

            <h2 className={heading}>
              What I Built
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">

              {metrics.map((metric) => (

                <div
                  key={metric.label}
                  className={`${glass} p-7 text-center`}
                >

                  <h3
                    className={`text-4xl md:text-5xl font-bold mb-3 ${gradientText}`}
                  >
                    {metric.value}
                  </h3>

                  <p className="text-base text-gray-600 dark:text-gray-300">
                    {metric.label}
                  </p>

                </div>

              ))}

            </div>

            <p className={paragraph}>
              Major Decisions brings career and academic information
              together in a single platform. I integrated the
              OpenWebNinja and umd.io APIs to connect career exploration
              with UMD's academic offerings.
            </p>

          </section>


          {/* Reflection */}

          <section className="border-t border-gray-900/10 dark:border-white/10 pt-8">

            <h2 className={heading}>
              Reflection
            </h2>

            <p className={`${paragraph} max-w-4xl`}>
              One of my biggest takeaways was that changing how we
              approach a problem can make a difference in the user
              experience. Instead of starting with a list of majors,
              I wanted students to have a clearer picture of what
              those majors could lead to.
            </p>

          </section>


          {/* What's Next */}

          <section>

            <h2 className={heading}>
              What's Next?
            </h2>

            <p className={`${paragraph} max-w-4xl`}>
              I'd love to test the platform with more students,
              improve the recommendations, and eventually expand it
              to other universities.
            </p>

          </section>

        </div>


        {/* Bottom Navigation */}

        <ProjectNavigation />

      </div>

    </section>
  );
}