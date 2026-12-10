import mdx from '@mdx-js/rollup'
import rehypeShiki from '@shikijs/rehype'
import { solidStart } from '@solidjs/start/config'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { defineConfig } from 'vite'
import pkg from '../package.json' with { type: 'json' }
import { llms, siteOf } from './llms'
import { showcase } from './showcase.ts'
import { codeTheme, dropBackground } from './src/code-theme'

const src = (p: string) => new URL(`../src/${p}`, import.meta.url).pathname
const site = siteOf(pkg)
// The site is served under its homepage's path, `/v1/`: the 2.x site proxies that path to this one.
const base = `${new URL(pkg.homepage).pathname.replace(/\/$/, '')}/`

export default defineConfig({
  base,
  // `package.json` is the one place the site's version, origin and repository URL live.
  define: {
    __SP_VERSION__: JSON.stringify(pkg.version),
    __SP_REPO__: JSON.stringify(site.repo),
    __SP_SITE__: JSON.stringify(pkg.homepage),
  },
  plugins: [
    {
      // MDX emits JSX first; vite-plugin-solid (inside solidStart) then compiles it like any .tsx.
      enforce: 'pre',
      ...mdx({
        jsx: true,
        jsxImportSource: 'solid-js',
        providerImportSource: 'solid-mdx',
        elementAttributeNameCase: 'html',
        stylePropertyNameCase: 'css',
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [rehypeShiki, { theme: codeTheme, transformers: [dropBackground] }],
        ],
      }),
    },
    tailwindcss(),
    llms(site),
    showcase(),
    solidStart({ extensions: ['mdx'], middleware: 'src/middleware.ts' }),
    nitro({
      baseURL: base,
      // Nitro (3.0.260610-beta) writes Vercel's immutable-cache route for the hashed client assets
      // without the base, as `/_build/assets/(.*)`, so it never matches; this one does.
      routeRules: {
        [`${base}_build/assets/**`]: {
          headers: { 'cache-control': 'public, max-age=31536000, immutable' },
        },
      },
    }),
  ],
  resolve: {
    alias: {
      'solid-route-progress/router': src('router.tsx'),
      'solid-route-progress/navigation': src('navigation.tsx'),
      'solid-route-progress/style.css': src('style.css'),
      'solid-route-progress': src('index.ts'),
    },
  },
  // The SolidStart 2.0.4 dev toolbar imports trace-mapping, whose UMD `resolve-uri` has no ESM
  // default export unless Vite pre-bundles it.
  optimizeDeps: { include: ['@solidjs/start > @jridgewell/trace-mapping'] },
  server: { port: 5200, strictPort: true },
})
