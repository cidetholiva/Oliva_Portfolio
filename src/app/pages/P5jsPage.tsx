import { X, ZoomIn } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';

import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ProjectTools } from '../components/ProjectTools';

import {
  BackToMyWork,
  ProjectNavigation,
} from '../components/ProjectNavigation';


const cdn =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/';

const waveclockImage =
  `${cdn}343e3e24-5315-41ae-9c60-a4bf5afc6e94_rw_1920.gif?h=d3c714eb3f9bc45a03b105a88eb41bf8`;

const imageCollageGif =
  `${cdn}f4bf0ef6-7912-434e-b060-e946069cbec4_rw_1920.gif?h=669c765c2383a43c198ad77f41ab43ce`;


const paragraph =
  'text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300';

const sectionTitle =
  'text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white';

const backButton =
  'inline-flex items-center gap-2 mb-8 px-5 py-3 rounded-full bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-800 dark:text-white hover:scale-105 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500';


/* Zoomable Artwork */

function Artwork({
  src,
  title,
  caption,
  eager = false,
}: {
  src: string;
  title: string;
  caption: string;
  eager?: boolean;
}) {

  return (

    <Dialog.Root>

      <Dialog.Trigger asChild>

        <button
          type="button"
          aria-label={`Enlarge ${title}`}
          className="group relative block w-full overflow-hidden rounded-2xl md:rounded-3xl bg-neutral-950 shadow-lg cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500"
        >

          <ImageWithFallback
            src={src}
            alt={title}
            loading={eager ? 'eager' : 'lazy'}
            className="block w-full aspect-video object-contain"
          />


          {/* Hover Caption */}

          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-5 pb-4 pt-12 text-left text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
          >

            <span>

              <span className="block font-semibold">

                {title}

              </span>

              <span className="block text-xs md:text-sm text-white/80 mt-1">

                {caption}

              </span>

            </span>

            <ZoomIn
              size={23}
              className="shrink-0"
            />

          </span>

        </button>

      </Dialog.Trigger>


      {/* Enlarged Image Preview */}

      <Dialog.Portal>

        <Dialog.Overlay className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-sm" />

        <Dialog.Content className="fixed left-1/2 top-1/2 z-[201] w-[94vw] max-w-[1400px] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-neutral-950 text-white shadow-2xl outline-none">

          <div className="flex items-center justify-between gap-4 p-4">

            <div>

              <Dialog.Title className="font-medium">

                {title}

              </Dialog.Title>

              <Dialog.Description className="text-sm text-white/70 mt-1">

                {caption}

              </Dialog.Description>

            </div>

            <Dialog.Close asChild>

              <button
                type="button"
                aria-label="Close image"
                className="flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-white/10 hover:bg-white/20"
              >

                <X
                  size={22}
                  aria-hidden="true"
                />

              </button>

            </Dialog.Close>

          </div>


          <div className="h-[75dvh] flex items-center justify-center px-3 pb-4">

            <ImageWithFallback
              src={src}
              alt={title}
              className="block w-full h-full object-contain"
            />

          </div>

        </Dialog.Content>

      </Dialog.Portal>

    </Dialog.Root>

  );

}


/* Creative Coding Page */

export function P5jsPage() {

  return (

    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">

      <div className="max-w-6xl mx-auto">


        {/* Back to My Work */}

        <BackToMyWork className={backButton} />


        {/* Project Introduction */}

        <header className="mb-8">

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent mb-4">

            Creative Coding

          </h1>


          <p className={`${paragraph} max-w-4xl mb-6`}>

            Explorations in generative art and animation
            using p5.js, JavaScript, and OpenProcessing.

          </p>


          <div className="flex flex-wrap items-center gap-3">

            {[
              'Creative Coding',
              'Generative Art',
              'Animation',
              'p5.js',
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


        {/* Animated Hero */}

        <div className="mb-8">

          <Artwork
            src={waveclockImage}
            title="Waveclock"
            caption="Parametric curves, Perlin noise, and animated motion."
            eager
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

              Creative Coder

            </dd>

          </div>


          {/* Deliverable */}

          <div>

            <dt className="text-sm text-gray-500 dark:text-gray-400 mb-2">

              Deliverable

            </dt>

            <dd className="font-medium">

              Two animated coding experiments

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
                  'JavaScript',
                ]}
              />

              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">

                p5.js · OpenProcessing

              </p>

            </dd>

          </div>

        </dl>


        {/* Project Content */}

        <div className="space-y-12 md:space-y-16">


          {/* Waveclock */}

          <section>

            <h2 className={`${sectionTitle} mb-4`}>

              Waveclock

            </h2>

            <p className={`${paragraph} max-w-4xl`}>

              An animated flower-like composition created
              with parametric curves and Perlin noise.
              I explored how mathematical patterns and
              small variations in movement can produce
              organic forms.

            </p>


            <h3 className="text-lg md:text-xl font-semibold mt-6 mb-2">

              What I Learned

            </h3>

            <p className={`${paragraph} max-w-4xl`}>

              I learned about performance optimization
              with spatial hashing, explored vector
              fields and noise-based motion, and
              discovered how simple rules can create
              complex patterns.

            </p>

          </section>


          {/* Image Collage */}

          <section className="border-t border-gray-900/10 dark:border-white/10 pt-10">

            <h2 className={`${sectionTitle} mb-4`}>

              Image Collage

            </h2>

            <p className={`${paragraph} max-w-4xl mb-6`}>

              An animated collage experimenting with
              image manipulation and different visual
              filters.

            </p>


            <Artwork
              src={imageCollageGif}
              title="Image Collage"
              caption="Animated image collage with visual filters."
            />


            <h3 className="text-lg md:text-xl font-semibold mt-6 mb-2">

              What I Learned

            </h3>

            <p className={`${paragraph} max-w-4xl`}>

              I deepened my understanding of recursion
              and mathematical modeling of nature while
              exploring the balance between control
              and randomness in generative artwork.

            </p>

          </section>

        </div>


        {/* Bottom Navigation */}

        <ProjectNavigation />

      </div>

    </main>

  );

}

export default P5jsPage;