import { defineConfig, passthroughImageService } from 'astro/config';
import starlight from '@astrojs/starlight';

const site = 'https://mmontielpz.github.io';
const base = '/tako';
const card = `${site}${base}/brand/social-preview.png`;
const publish = process.env.TAKO_PUBLISH === 'true';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  image: { service: passthroughImageService() },
  build: { inlineStylesheets: 'always' },
  integrations: [
    starlight({
      title: 'TAKO',
      description: 'Your Research Mate. A local-first Scientific Research Workspace (ARDE).',
      favicon: '/brand/tako-icon.svg',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/mmontielpz/tako' },
      ],
      head: [
        ...(publish
          ? []
          : [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' } }]),
        { tag: 'meta', attrs: { property: 'og:image', content: card } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: card } },
      ],
      customCss: ['./src/styles/theme.css'],
      sidebar: [
        {
          label: 'TAKO',
          items: [
            { slug: 'getting-started', label: 'Getting Started' },
            { slug: 'capabilities', label: 'Capabilities & Integrity' },
            { slug: 'sources-and-assistants', label: 'Sources & Assistants' },
            { slug: 'architecture', label: 'Architecture' },
            { slug: 'vision', label: 'Research Vision' },
            { slug: 'roadmap', label: 'Roadmap' },
            { slug: 'brand', label: 'Brand Assets' },
          ],
        },
      ],
      credits: false,
    }),
  ],
});
