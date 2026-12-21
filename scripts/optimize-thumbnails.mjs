import { createServer } from 'vite';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const outputDirectory = path.resolve(
  'src/app/assets/archive'
);

await fs.mkdir(outputDirectory, {
  recursive: true,
});

// Read the existing project data

const server = await createServer({
  server: {
    middlewareMode: true,
  },
  appType: 'custom',
  optimizeDeps: {
    noDiscovery: true,
    include: [],
  },
});

let projects;

try {
  const module = await server.ssrLoadModule(
    '/src/app/data/projects.ts'
  );

  projects = module.archiveProjects;
} finally {
  await server.close();
}

for (const project of projects) {
  const url = project.image;

  // Never download or convert GIFs

  if (
    !url ||
    !url.startsWith('https://cdn.myportfolio.com/') ||
    !/\.(png|jpe?g|webp)(?:\?|$)/i.test(url)
  ) {
    console.log(`Skipped: ${project.title}`);
    continue;
  }

  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(60000),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const original = Buffer.from(
      await response.arrayBuffer()
    );

    const metadata = await sharp(original).metadata();

    // Extra protection for animated images

    if (
      metadata.format === 'gif' ||
      (metadata.pages ?? 1) > 1
    ) {
      console.log(`Animation preserved: ${project.title}`);
      continue;
    }

    const optimized = await sharp(original)
      .rotate()
      .resize(1200, 1200, {
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({
        quality: 90,
      })
      .toBuffer();

    // Only save if the optimized image is smaller

    if (optimized.length >= original.length) {
      console.log(`Already optimized: ${project.title}`);
      continue;
    }

    const filename = `${project.id}-thumb.webp`;

    await fs.writeFile(
      path.join(outputDirectory, filename),
      optimized
    );

    const savings = (
      (1 - optimized.length / original.length) *
      100
    ).toFixed(1);

    console.log(
      `Optimized: ${project.title} — ${savings}% smaller`
    );

  } catch (error) {
    console.log(
      `Could not optimize ${project.title}: ${error.message}`
    );
  }
}

console.log('Thumbnail optimization complete!');