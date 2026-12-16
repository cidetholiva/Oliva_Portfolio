import { useState } from 'react';

const logos: Record<string, string> = {
  Figma: 'logos:figma',
  Canva: 'simple-icons:canva',
  React: 'logos:react',
  'React Native': 'logos:react',
  'Tailwind CSS': 'logos:tailwindcss-icon',
  Supabase: 'logos:supabase-icon',
  Vite: 'logos:vitejs',
  Vercel: 'logos:vercel-icon',
  JavaScript: 'logos:javascript',
  TypeScript: 'logos:typescript-icon',
  Python: 'logos:python',
  HTML: 'logos:html-5',
  CSS: 'logos:css-3',
  GitHub: 'logos:github-icon',
  Framer: 'logos:framer',
  Unity: 'simple-icons:unity',
  Blender: 'logos:blender',
  'Adobe Illustrator': 'logos:adobe-illustrator',
  'Adobe Photoshop': 'logos:adobe-photoshop',
  Tableau: 'logos:tableau-icon',
  MySQL: 'logos:mysql-icon',
  Miro: 'logos:miro',
  Jira: 'logos:jira',
  Expo: 'simple-icons:expo',
  MongoDB: 'logos:mongodb-icon',
  Gemini: 'simple-icons:googlegemini',
  ElevenLabs: 'simple-icons:elevenlabs',
  Motion: 'simple-icons:framer',
  MediaPipe: 'simple-icons:mediapipe',
  'Figma Make': 'logos:figma',
};

const colors: Record<string, string> = {
  Canva: '#00C4CC',
  Gemini: '#4285F4',
  MediaPipe: '#0097A7',
};

const monochromeTools = [
  'Vercel',
  'GitHub',
  'Unity',
  'Expo',
  'ElevenLabs',
  'Motion',
];

function getLogo(name: string) {
  if (name === 'Procreate') {
    return 'https://upload.wikimedia.org/wikipedia/commons/0/03/Procreate_logo.png';
  }

  const icon = logos[name];

  if (!icon) return undefined;

  const [collection, key] = icon.split(':');

  return `https://api.iconify.design/${collection}/${key}.svg${
    colors[name]
      ? '?color=' + encodeURIComponent(colors[name])
      : ''
  }`;
}

function ToolIcon({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);

  const logo = getLogo(name);

  return (
    <div
      tabIndex={0}
      aria-label={name}
      className="group relative flex-1 min-w-0 max-w-[38px] flex items-center justify-center cursor-default rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-500"
    >

      {logo && !failed ? (

        <img
          src={logo}
          alt=""
          loading="lazy"
          className={`w-full h-auto aspect-square object-contain transition-transform duration-200 group-hover:scale-110 group-focus-visible:scale-110 ${
            monochromeTools.includes(name)
              ? 'dark:invert'
              : ''
          }`}
          onError={() => setFailed(true)}
        />

      ) : (

        <span className="text-[10px] font-medium text-gray-600 dark:text-gray-300 text-center break-words">
          {name}
        </span>

      )}

      {/* Hover Tooltip */}

      <div
        aria-hidden="true"
        className="absolute top-full left-1/2 -translate-x-1/2 mt-3 z-50 px-3 py-1.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-medium whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-visible:opacity-100 group-focus-visible:visible transition-all duration-200 pointer-events-none"
      >
        {name}
      </div>

    </div>
  );
}

export function ProjectTools({
  tools,
}: {
  tools: string[];
}) {
  return (
    <div className="flex flex-nowrap items-center gap-2 md:gap-3 py-2 overflow-visible">

      {tools.map(tool => (

        <ToolIcon
          key={tool}
          name={tool}
        />

      ))}

    </div>
  );
}