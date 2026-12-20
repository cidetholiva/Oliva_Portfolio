import { useState } from 'react';
import { ArrowDownRight, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { BackToMyWork, ProjectNavigation } from '../components/ProjectNavigation';

const coverImage =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/ec3038ac-cc53-407f-909a-11372cb9d5f7_rw_1920.png?h=be1b946cc3bdffe6def427209086465e';


const courses = [
  {
    id: 'budt-702',
    courseName: 'BUDT 702 – Database Management Systems',
    overview:
      'This course focused on the full lifecycle of database system development, from requirements gathering to implementation. Working in teams, we translated real-world business scenarios into functioning database solutions, learning how to balance technical constraints with organizational needs.',
    concepts:
      'Entity-relationship modeling and normalization principles, relational schema design and referential integrity, business rules translation into database constraints, SQL DDL and DML operations (CREATE, INSERT, SELECT, UPDATE, DELETE), frontend-backend integration for information systems, and collaborative system documentation practices.',
    tools:
      'SQL, Lucidchart (ER diagrams), Microsoft Word & PowerPoint (system documentation)',
    skills:
      'I developed the ability to analyze complex business requirements and translate them into structured database designs. I learned to apply normalization techniques to reduce redundancy while maintaining data integrity. Through team-based projects, I gained experience designing end-to-end systems and communicating technical decisions to diverse audiences. This course taught me to think critically about data architecture and how database design impacts system scalability and performance.',
  },
  {
    id: 'budt-731',
    courseName: 'BUDT 731 – Data Models & Decisions (R)',
    overview:
      'This course emphasized making informed business decisions through data analysis and statistical modeling. I learned to move from raw datasets to actionable insights by applying quantitative methods, creating visualizations, and interpreting results in a business context.',
    concepts:
      'Data-driven decision-making frameworks, statistical analysis and regression modeling, data visualization principles for insight communication, pattern recognition and relationship identification in datasets, and translating analytical findings into strategic recommendations.',
    tools:
      'R (data analysis and modeling), Excel (data manipulation), Tableau (visualization and dashboards)',
    skills:
      'I built a strong foundation in using R for statistical analysis, including data cleaning, transformation, and modeling. I learned how to choose appropriate analytical techniques based on the problem type and data characteristics. Through hands-on projects, I developed the ability to create compelling visualizations that tell a clear story and guide decision-making. This course strengthened my skills in interpreting statistical outputs and communicating technical findings to non-technical stakeholders in a way that drives action.',
  },
  {
    id: 'inst-327',
    courseName: 'INST 327 – Database Design & Modeling',
    overview:
      'This course deepened my understanding of relational database theory and practical implementation. I learned to design databases that not only function correctly but also consider the broader social and ethical implications of how data is structured and accessed.',
    concepts:
      'Relational database theory and normalization techniques, requirements analysis and user-centered database design, entity-relationship modeling and schema development, SQL querying and database implementation strategies, data quality, ethics, and equity considerations in database design, and individual and team-based database development workflows.',
    tools:
      'SQL, Relational Database Management Systems (RDBMS)',
    skills:
      'I gained hands-on experience building and querying working databases from scratch, applying both individual and collaborative approaches. I learned to conduct requirements analysis with a user-oriented mindset, ensuring that database designs align with real user needs. This course taught me to think critically about the ethical dimensions of data design—how choices in schema structure, access control, and data collection can impact fairness and equity. I developed stronger SQL querying skills and learned to evaluate tradeoffs between theoretical best practices and practical constraints.',
  },
];


const paragraph =
  'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const sectionTitle =
  'text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white';

const divider =
  'border-gray-900/10 dark:border-white/10';

const gradientText =
  'bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent';

const backButton =
  'inline-flex items-center justify-center gap-2 mb-8 px-5 py-3 rounded-full bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-800 dark:text-white hover:scale-105 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500';


/* Image viewer */

function Artwork({
  src,
  caption,
  cover = false,
}: {
  src: string;
  caption: string;
  cover?: boolean;
}) {
  return (
    <Dialog.Root>

      <Dialog.Trigger asChild>

        <button
          type="button"
          aria-label={`Enlarge ${caption}`}
          className={`group relative block w-full overflow-hidden rounded-2xl shadow-lg cursor-zoom-in bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 ${
            cover ? 'aspect-video' : ''
          }`}
        >

          <ImageWithFallback
            src={src}
            alt={caption}
            loading={cover ? 'eager' : 'lazy'}
            decoding="async"
            className={`block w-full object-contain ${
              cover ? 'h-full' : 'h-auto'
            }`}
          />

          <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-black/75 px-4 py-3 text-left text-sm font-medium text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity duration-200">
            {caption}
          </span>

        </button>

      </Dialog.Trigger>


      <Dialog.Portal>

        <Dialog.Overlay className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-sm" />

        <Dialog.Content className="fixed left-1/2 top-1/2 z-[201] w-[94vw] max-w-[1400px] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-neutral-950 text-white shadow-2xl outline-none">

          <div className="flex items-center justify-between gap-4 px-4 py-3">

            <Dialog.Title className="font-medium">
              {caption}
            </Dialog.Title>

            <Dialog.Description className="sr-only">
              Enlarged project image. Press Escape or the close
              button to return.
            </Dialog.Description>

            <Dialog.Close asChild>

              <button
                type="button"
                aria-label="Close image viewer"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X size={24} aria-hidden="true" />
              </button>

            </Dialog.Close>

          </div>

          <div className="flex h-[76dvh] items-center justify-center overflow-hidden px-2 pb-3 sm:px-4 sm:pb-4">

            <ImageWithFallback
              src={src}
              alt={caption}
              className="h-full w-full object-contain rounded-xl"
            />

          </div>

        </Dialog.Content>

      </Dialog.Portal>

    </Dialog.Root>
  );
}


/* Main project page */

export function AcademicDataPage() {

  const [activeCourse, setActiveCourse] =
    useState(courses[0].id);

  function jumpToCourse(id: string) {

    setActiveCourse(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    });

  }

  return (
    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">

      <div className="max-w-6xl mx-auto">

        <BackToMyWork className={backButton} />


        {/* Header */}

        <header className="mb-8">

          <h1 className={`text-5xl md:text-6xl font-bold tracking-tight mb-4 ${gradientText}`}>
            Data Analytics Coursework
          </h1>

          <p className={`${paragraph} max-w-4xl mb-6`}>
            Building foundational skills in statistics,
            machine learning, and data infrastructure.
          </p>

          <div className="flex flex-wrap items-center gap-3">

            {[
              'SQL',
              'R',
              'Database Design',
              'Statistics',
              'Data Visualization',
            ].map(tag => (

              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-rose-400/15 text-rose-600 dark:text-rose-300 text-sm"
              >
                {tag}
              </span>

            ))}

          </div>

        </header>


        {/* Cover image */}

        <div className="mb-8">

          <Artwork
            src={coverImage}
            caption="Entity-relationship diagram"
            cover
          />

        </div>


        {/* Course navigation buttons */}

        <nav
          aria-label="Coursework sections"
          className={`flex flex-wrap gap-3 sm:gap-4 py-6 border-y ${divider} mb-12`}
        >

          {courses.map(course => (

            <button
              key={course.id}
              type="button"
              aria-controls={course.id}
              aria-pressed={activeCourse === course.id}
              onClick={() => jumpToCourse(course.id)}
              className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm sm:text-base font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 hover:bg-gradient-to-r hover:from-rose-500 hover:to-pink-500 hover:text-white ${
                activeCourse === course.id
                  ? 'border-transparent bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-500/25'
                  : 'bg-white/75 dark:bg-white/10 text-gray-900 dark:text-white border-white/50 dark:border-white/10'
              }`}
            >

              {course.courseName.split(' – ')[0]}

              <ArrowDownRight
                size={18}
                aria-hidden="true"
              />

            </button>

          ))}

        </nav>


        {/* Coursework sections */}

        <div className="space-y-14 md:space-y-20">

          {courses.map((course, index) => (

            <section
              id={course.id}
              key={course.id}
              className={`scroll-mt-28 space-y-8 ${
                index > 0 ? `border-t ${divider} pt-10` : ''
              }`}
            >

              <h2 className={`text-3xl md:text-4xl font-bold tracking-tight ${gradientText}`}>

                {course.courseName}

              </h2>


              {/* Overview */}

              <div>

                <h3 className={`${sectionTitle} mb-3`}>
                  Overview
                </h3>

                <p className={paragraph}>
                  {course.overview}
                </p>

              </div>


              {/* Key concepts and tools */}

              <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-8">

                <div>

                  <h3 className={`${sectionTitle} mb-3`}>
                    Key Concepts
                  </h3>

                  <p className={paragraph}>
                    {course.concepts}
                  </p>

                </div>


                <div>

                  <h3 className={`${sectionTitle} mb-3`}>
                    Tools &amp; Technologies
                  </h3>

                  <p className={paragraph}>
                    {course.tools}
                  </p>

                </div>

              </div>


              {/* Skills developed */}

              <div>

                <h3 className={`${sectionTitle} mb-3`}>
                  Key Skills Developed
                </h3>

                <p className={paragraph}>
                  {course.skills}
                </p>

              </div>

            </section>

          ))}

        </div>


        {/* Bottom navigation */}

        <ProjectNavigation />

      </div>

    </main>
  );
}

export default AcademicDataPage;