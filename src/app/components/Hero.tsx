
import {
  ArrowRight,
  Mail,
} from 'lucide-react';

import {
  ImageWithFallback,
} from './figma/ImageWithFallback';

const characterImage =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/4baf6423-29a5-4869-8575-a139ea286461_rw_1200.gif?h=670804deba2a1cdb68f2fc5f0ffa43b0';

const skills = [
  'UI/UX',
  'Product',
  'Development',
  'AI',
  'Digital Media',
];

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen pt-32 pb-20 px-6"
    >

      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Column */}

          <div className="space-y-8">

            {/* Introduction */}

            <div className="space-y-4">

              <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-br from-rose-500 via-pink-500 to-rose-400 bg-clip-text text-transparent">

                Hi, I'm Cideth!

              </h1>

              <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300">

                A multidisciplinary designer blending technology, visual storytelling, and human-centered design.

              </p>

            </div>

            {/* Skills */}

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-lg md:text-xl font-medium text-gray-600 dark:text-gray-300">

              {skills.map((skill, index) => (

                <span
                  key={skill}
                  className="flex items-center gap-3 whitespace-nowrap"
                >

                  {index > 0 && (
                    <span
                      className="text-rose-500 text-2xl font-bold leading-none"
                      aria-hidden="true"
                    >
                      •
                    </span>
                  )}

                  {skill}

                </span>

              ))}

            </div>

            {/* CTA Buttons */}

            <div className="flex flex-wrap gap-4">

              <a
                href="#work"
                className="flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xl shadow-rose-500/40 hover:shadow-rose-500/60 hover:scale-105 transition-[transform,box-shadow]"
              >

                View My Work

                <ArrowRight className="w-5 h-5" />

              </a>

              <a
                href="#contact"
                className="flex items-center gap-2 px-8 py-4 rounded-full backdrop-blur-md bg-white/60 dark:bg-white/10 border border-white/40 text-gray-800 dark:text-white hover:bg-white/80 dark:hover:bg-white/20 transition-colors"
              >

                <Mail className="w-5 h-5" />

                Contact Me

              </a>

            </div>

          </div>

          {/* Right Column */}

          <div className="relative">

            {/* Lightweight Gradient Glow */}

            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(244, 114, 182, 0.22) 0%, rgba(251, 146, 60, 0.08) 45%, transparent 75%)',
              }}
            />

            {/* Animated Character */}

            <ImageWithFallback
              src={characterImage}
              alt="Cideth's animated character illustration"
              className="relative w-full h-auto object-contain"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />

          </div>

        </div>

      </div>

    </section>
  );
}
