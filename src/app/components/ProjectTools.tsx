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

const localMixamoLogos = import.meta.glob<string>(
  '../assets/tool-logos/mixamo.png',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

function getLogo(name: string) {
  const normalized = name.trim().toLowerCase();

  // C# Logo
  if (['c#', 'c sharp', 'csharp'].includes(normalized)) {
    return 'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/a3159730-4f90-43c8-8340-52b307a2af98_rw_600.png?h=a35d5c7397b86fc222daee208be3d33b';
  }

  // Mixamo Logo
  if (['mixamo', 'adobe mixamo'].includes(normalized)) {
    return (
      localMixamoLogos['../assets/tool-logos/mixamo.png'] ??
      'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/4e8d7a57-b3e3-48f7-9ea2-06a5d277e2a3_rw_1200.png?h=f64bf72b54eb9ff2d321c6912da2fd07'
    );
  }

  // TouchDesigner Logo
  if (normalized === 'touchdesigner') {
    return 'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/b214e020-5740-42a8-ae3e-30ff3ddfff81_rw_600.png?h=e04b2cddb3af2ccac4a4bf2dda1895f1';
  }

  // Lens Studio Logo
  if (
    ['lens studio', 'snapchat lens studio', 'snap lens studio'].includes(normalized)
  ) {
    return 'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/b1db2105-97bd-4041-91a5-2a9b7fb144ba_rw_600.png?h=93b0bc6b99eef12b927d07445460cc14';
  }

  // Procreate Logo
  if (normalized === 'procreate') {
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
  const [failedLogo, setFailedLogo] = useState<string | null>(null);

  const logo = getLogo(name);

  const isMixamo = ['mixamo', 'adobe mixamo'].includes(
    name.trim().toLowerCase()
  );

  return (
    <div
      tabIndex={0}
      aria-label={name}
      className="group relative flex-1 min-w-0 max-w-[38px] flex items-center justify-center cursor-default rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-500"
    >
      {logo && failedLogo !== logo ? (
        <img
          key={logo}
          src={logo}
          referrerPolicy={isMixamo ? 'no-referrer' : undefined}
          alt=""
          loading="lazy"
          className={`w-full h-auto aspect-square object-contain transition-transform duration-200 ${
            isMixamo
              ? 'scale-[1.85] group-hover:scale-[2.035] group-focus-visible:scale-[2.035]'
              : 'group-hover:scale-110 group-focus-visible:scale-110'
          } ${
            monochromeTools.includes(name)
              ? 'dark:invert'
              : ''
          }`}
          onError={() => setFailedLogo(logo)}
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