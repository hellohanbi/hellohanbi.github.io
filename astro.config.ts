// @ts-check
import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import pagefind from 'astro-pagefind'
import remarkGfm from 'remark-gfm'
import { remarkReadingTime } from './src/utils/readTime'
import tailwindcss from '@tailwindcss/vite'

// User page (hellohanbi.github.io) → served at the domain root, so base is '/'.
// If this ever moves to a project page, set base to '/<repo-name>'.
// https://astro.build/config
export default defineConfig({
  site: 'https://hellohanbi.github.io',
  base: '/',

  // Conservative dev server: pinned port (avoids the neighbour project's 5173)
  // and bound to localhost only so nothing is exposed on the local network.
  server: {
    port: 4321,
    host: false,
  },

  devToolbar: {
    enabled: false,
  },

  i18n: {
    defaultLocale: 'ko',
    locales: ['ko', 'en'],
  },

  markdown: {
    // remark-gfm is registered explicitly rather than relying on `markdown.gfm`.
    // In Astro 6 `markdown.gfm` is an un-defaulted optional (and deprecated), so
    // it resolves to `undefined`; @astrojs/mdx then spreads that `undefined` over
    // its own `gfm: true` default and drops GFM entirely. The result is that
    // tables/strikethrough work in `.md` but silently render as literal text in
    // `.mdx` — which is the format every post here uses. unified() dedupes a
    // plugin registered twice, so this stays safe for `.md` files too.
    remarkPlugins: [remarkGfm, remarkReadingTime],
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },

  integrations: [
    mdx(),
    pagefind(),

    sitemap({
      i18n: {
        defaultLocale: 'ko',
        locales: {
          ko: 'ko',
          en: 'en',
        },
      },
    }),
  ],

  vite: {
    // @tailwindcss/vite is typed against a different copy of vite than the one
    // Astro 6 bundles (rolldown-vite), so the Plugin types don't line up under
    // `astro check`. The plugin works correctly at runtime; cast to satisfy tsc.
    plugins: [tailwindcss() as never],
  },
})
