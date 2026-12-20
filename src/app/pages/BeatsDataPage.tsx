import { X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { BackToMyWork, ProjectNavigation } from '../components/ProjectNavigation';

const coverImage =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/03354bd6-7331-49c6-8e3d-d06c2e6a8772_rw_3840.png?h=60a7c58d9d3899086800cb39b969cd95';

const aidaFrameworkImage =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/1765e4b3-ec72-4965-85c2-eef0aab9d6ff_rw_1920.png?h=822e5a575fc2bd73e8444ff3a158f6c3';

const journeyMapImage =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/0cdb26e1-e757-4f50-b63b-0ae813ab0ad4_rw_1920.png?h=e07e0e90bd9cb537bf93a6fc0ce95497';


const reflection =
  'Comparing the Customer Journey Map and the AIDA framework helped me better understand how users move through both emotional and decision-based experiences. AIDA highlights the critical moments where users form interest and decide to act, while the customer journey map reveals what happens before and after those moments. Through this comparison, I learned that many usability issues occur not because users lack motivation, but because small points of friction or unclear information interrupt their flow. This exercise reinforced the importance of designing for clarity, emotional engagement, and continuity across the entire user experience—not just the point of conversion.';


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

export function BeatsDataPage() {
  return (
    <main className="min-h-screen pt-28 md:pt-32 pb-20 px-6 text-gray-900 dark:text-white">

      <div className="max-w-6xl mx-auto">

        <BackToMyWork className={backButton} />


        {/* Header */}

        <header className="mb-8">

          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
            Data &amp; AI · Industry Experience
          </p>

          <h1 className={`text-5xl md:text-6xl font-bold tracking-tight mb-4 ${gradientText}`}>
            Beats by Dre — Consumer Insights
          </h1>

          <p className={`${paragraph} max-w-4xl mb-6`}>
            Consumer data analysis exploring insights
            and opportunities for the Beats by Dre brand.
          </p>

          <div className="flex flex-wrap items-center gap-3">

            {[
              'Consumer Analytics',
              'AIDA Framework',
              'Customer Journey Mapping',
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

        <div className="mb-12">

          <Artwork
            src={coverImage}
            caption="Beats by Dre — Consumer Data Insights"
            cover
          />

        </div>


        {/* Research artifacts */}

        <div className="space-y-14">


          {/* AIDA Framework */}

          <section className={`border-t ${divider} pt-10`}>

            <h2 className={`${sectionTitle} mb-5`}>
              AIDA Framework
            </h2>

            <Artwork
              src={aidaFrameworkImage}
              caption="AIDA Framework"
            />

          </section>


          {/* Journey Map */}

          <section className={`border-t ${divider} pt-10`}>

            <h2 className={`${sectionTitle} mb-5`}>
              Journey Map
            </h2>

            <Artwork
              src={journeyMapImage}
              caption="Customer Journey Map"
            />

          </section>


          {/* Reflection */}

          <section className={`border-t ${divider} pt-8`}>

            <h2 className={`${sectionTitle} mb-5`}>
              Reflection
            </h2>

            <p className={paragraph}>
              {reflection}
            </p>

          </section>

        </div>


        {/* Bottom navigation */}

        <ProjectNavigation />

      </div>

    </main>
  );
}

export default BeatsDataPage;