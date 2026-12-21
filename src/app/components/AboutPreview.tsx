const profileImage =
  'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/95dc9333-a2df-419a-a30c-a0990aaf7f54_rw_1920.jpg?h=6f1a034031d5b8c44bd2484dec4309c8';

export function AboutPreview() {
  return (
    <section id="about" className="py-16 px-6 scroll-mt-24">

      <div className="max-w-6xl mx-auto">

        <div className="backdrop-blur-2xl bg-white/40 dark:bg-white/10 border border-white/40 dark:border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl">

          {/* Heading */}

          <h2 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent mb-10">
            About Me
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-8 md:gap-10 items-center">

            {/* Profile Picture */}

            <div className="flex justify-center items-center lg:-translate-y-6">

              <div
                className="relative w-60 h-60 md:w-[280px] md:h-[280px] rounded-full overflow-hidden border-4 border-white"
                style={{
                  boxShadow: '0 15px 45px rgba(244, 63, 94, 0.35)',
                }}
              >

                <img
                  src={profileImage}
                  alt="Cideth Oliva"
                  className="w-full h-full object-cover object-[50%_60%] scale-[1.08]"
                />

              </div>

            </div>

            {/* About Text */}

            <div className="space-y-6 text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300">

              <p>
                Hi! I'm Cideth Oliva,a first-gen college graduate from UMD currently pursuing my Master's in Information Systems & AI. I love
                exploring the creative and technical sides of tech,
                with a particular interest in accessibility, inclusive
                design, and representation. I'm currently a Product
                Management and UI/UX Extern at BeReal and am looking
                for opportunities in product, design, and development.
              </p>

              <p>
                In my free time, I love thrifting, taking digi pics,
                doing DIYs, making new friends, and taking way too
                many pictures of my cat, Milo!
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}