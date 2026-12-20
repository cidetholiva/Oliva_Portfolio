import { useRef, useState, type PointerEvent } from 'react';
import { Play } from 'lucide-react';

import { ProjectTools } from '../components/ProjectTools';

import {
  BackToMyWork,
  ProjectNavigation,
} from '../components/ProjectNavigation';


type AnimationCaseStudyProps = {
  title: string;
  description: string;
  videoId: string;
  tags: string[];
  overview: string;
  learned: string;
};


const paragraph =
  'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const sectionTitle =
  'text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white';

const backButton =
  'inline-flex items-center gap-2 mb-8 px-5 py-3 rounded-full bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-800 dark:text-white hover:scale-105 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500';


/* Video Player */

function AnimationVideo({
  videoId,
  title,
}: {
  videoId: string;
  title: string;
}) {

  const [playing, setPlaying] = useState(false);

  const cursorRef = useRef<HTMLSpanElement>(null);

  const playerRef = useRef<HTMLIFrameElement>(null);


  function moveCursor(
    event: PointerEvent<HTMLButtonElement>
  ) {

    const bounds =
      event.currentTarget.getBoundingClientRect();

    const radius = 56;

    const x = Math.max(
      radius,
      Math.min(
        event.clientX - bounds.left,
        bounds.width - radius
      )
    );

    const y = Math.max(
      radius,
      Math.min(
        event.clientY - bounds.top,
        bounds.height - radius
      )
    );

    if (cursorRef.current) {

      cursorRef.current.style.left = `${x}px`;

      cursorRef.current.style.top = `${y}px`;

    }
  }


  function playVideo() {

    setPlaying(true);

    playerRef.current?.focus();

  }


  return (

    <div className="relative w-full aspect-video overflow-hidden rounded-2xl md:rounded-3xl bg-black shadow-xl">

      <iframe
        ref={playerRef}
        src={`https://www.youtube.com/embed/${videoId}?playsinline=1${playing ? '&autoplay=1' : ''}`}
        title={title}
        className="absolute inset-0 w-full h-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
      />


      {/* Pink Click to Play Cursor */}

      {!playing && (

        <button
          type="button"
          aria-label={`Play ${title}`}
          onPointerEnter={moveCursor}
          onPointerMove={moveCursor}
          onClick={playVideo}
          className="group/cursor absolute inset-0 z-10 hidden w-full cursor-none border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-rose-500 [@media(hover:hover)_and_(pointer:fine)]:block"
        >

          <span
            ref={cursorRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 scale-75 flex-col items-center justify-center gap-1 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xl shadow-rose-500/30 opacity-0 transition-[opacity,scale] duration-150 group-hover/cursor:scale-100 group-hover/cursor:opacity-100 group-focus-visible/cursor:scale-100 group-focus-visible/cursor:opacity-100"
          >

            <Play
              size={22}
              fill="currentColor"
            />

            <span className="text-xs font-semibold whitespace-nowrap">

              Click to play

            </span>

          </span>

        </button>

      )}

    </div>

  );
}


/* Shared Animation Case Study Layout */

export function AnimationCaseStudy({
  title,
  description,
  videoId,
  tags,
  overview,
  learned,
}: AnimationCaseStudyProps) {

  return (

    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">

      <div className="max-w-6xl mx-auto">


        {/* Back to My Work */}

        <BackToMyWork className={backButton} />


        {/* Project Introduction */}

        <header className="mb-8">

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent mb-4">

            {title}

          </h1>


          <p className={`${paragraph} max-w-4xl mb-6`}>

            {description}

          </p>


          <div className="flex flex-wrap items-center gap-3">

            {tags.map(tag => (

              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-rose-400/15 text-rose-600 dark:text-rose-300 text-sm"
              >

                {tag}

              </span>

            ))}

          </div>

        </header>


        {/* Full Width Video */}

        <div className="mb-8">

          <AnimationVideo
            key={videoId}
            videoId={videoId}
            title={title}
          />

        </div>


        {/* Project Details */}

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-gray-900/10 dark:border-white/10 mb-12">


          {/* Role */}

          <div>

            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">

              My Role

            </dt>

            <dd className="font-medium">

              Animator & Illustrator

            </dd>

          </div>


          {/* Deliverable */}

          <div>

            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">

              Deliverable

            </dt>

            <dd className="font-medium">

              Animated short film

            </dd>

          </div>


          {/* Tools */}

          <div>

            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-1">

              Tools

            </dt>

            <dd>

              <ProjectTools
                tools={[
                  'Procreate',
                  'Adobe Illustrator',
                ]}
              />

              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">

                Sound effects: Free Sounds

              </p>

            </dd>

          </div>

        </dl>


        {/* Case Study Content */}

        <div className="space-y-12">


          {/* Overview */}

          <section>

            <h2 className={`${sectionTitle} mb-4`}>

              Overview

            </h2>

            <p className={`${paragraph} max-w-4xl`}>

              {overview}

            </p>

          </section>


          {/* What I Learned */}

          <section className="pt-10 border-t border-gray-900/10 dark:border-white/10">

            <h2 className={`${sectionTitle} mb-4`}>

              What I Learned

            </h2>

            <p className={`${paragraph} max-w-4xl`}>

              {learned}

            </p>

          </section>

        </div>


        {/* Bottom Navigation */}

        <ProjectNavigation />

      </div>

    </main>

  );
}


/* Alone With My Feelings */

export function AnimationPage() {

  return (

    <AnimationCaseStudy

      title="Alone With My Feelings"

      description="A mixed-media animation exploring anxiety and tiredness through a girl's dreams."

      videoId="2EQfugpWC2Y"

      tags={[
        '2D Animation',
        'Mixed Media',
        'Visual Storytelling',
      ]}

      overview="In this mixed-media animation, I explored different illustration styles while keeping a consistent character and storyline. The main character comes home to do her homework but falls asleep at her computer. The following scenes take place in her dreams, where two little stars represent anxiety and tiredness."

      learned="I discovered techniques for combining photography with 2D animation and learned how to transition between visual styles while maintaining a cohesive storyline."

    />

  );
}

export default AnimationPage;