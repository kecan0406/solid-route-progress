# solid-route-progress

[![npm](https://img.shields.io/npm/v/solid-route-progress.svg)](https://www.npmjs.com/package/solid-route-progress)
[![CI](https://github.com/kecan0406/solid-route-progress/actions/workflows/ci.yml/badge.svg)](https://github.com/kecan0406/solid-route-progress/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/kecan0406/solid-route-progress)

A route progress bar for [SolidJS](https://solidjs.com) 2: the thin loading bar along the top of the page while the next route loads. The loading drift is one CSS transition, so you theme and retime it from CSS.

<a href="https://solid-route-progress.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://solid-route-progress.vercel.app/brand/banner-dark.png">
    <img alt="solid-route-progress: Progress, drawn in CSS. The mark, a bar two-thirds along its track, beside the name, under a progress bar." src="https://solid-route-progress.vercel.app/brand/banner-light.png">
  </picture>
</a>

[Documentation](https://solid-route-progress.vercel.app/docs) · [Live demo](https://solid-route-progress.vercel.app) · [Example on StackBlitz](https://stackblitz.com/github/kecan0406/solid-route-progress/tree/main/examples/start?file=src/App.tsx)

## Why solid-route-progress?

- With `@solidjs/router` it takes one component. `<RouteProgress />` follows `useIsRouting()`, so links, `navigate()`, back/forward, form-action redirects and every `<Loading>` the next route waits on show the bar.
- The drift toward completion is a single CSS transition, and no JavaScript timer steps it. Color, height and timing are custom properties.
- A navigation shorter than `delay` (200 ms) draws nothing, so quick loads never flash.
- Routes, `track(fetch(...))` and your own `start()` each hold the bar, and it completes when the last one lets go. It shows from inside an `action()` too, while the action is still in flight.
- Navigations that leave the page (external links, form posts, reloads) show it too, through the Navigation API. `solid-route-progress/navigation` works without a router.
- Styles sit in a cascade layer, so Tailwind v4 utilities win without `!important`, and `data-state` works as a variant. The bar renders on the server and is a labeled `role="progressbar"` that follows `dir="rtl"` and forced colors.
- `<RouteProgress />` adds about 2.4 kB min+gzip to your bundle, and there are no dependencies. The bar only animates `opacity` and `translate`, so it stays smooth on the compositor thread while the next route keeps the main thread busy.

## Installation

```sh
npm i solid-route-progress
# or
pnpm add solid-route-progress
# or
yarn add solid-route-progress
# or
bun add solid-route-progress
# or
deno add npm:solid-route-progress
```

It needs Solid 2: `solid-js` and `@solidjs/web` 2.0 or later, and `@solidjs/router` 2.0 or later for the router integration. The bar draws in Chrome and Edge 111, Firefox 113 and Safari 15.4 or later; see [browser support](https://solid-route-progress.vercel.app/docs/installation#browsers).

| Your app                     | Install                  | Docs                                                   | Support                     |
| ---------------------------- | ------------------------ | ------------------------------------------------------ | --------------------------- |
| Solid 2                      | `solid-route-progress`   | [2.x](https://solid-route-progress.vercel.app/docs)    | features and fixes          |
| Solid 1, SolidStart included | `solid-route-progress@1` | [1.x](https://solid-route-progress.vercel.app/v1/docs) | bug and security fixes only |

## Usage

Import the stylesheet once:

```css
/* src/app.css */
@import 'tailwindcss'; /* optional */
@import 'solid-route-progress/style.css';
```

Render the bar once in the router's root layout, the render-prop child of `<Router>`:

```tsx
// src/App.tsx
import { createRouter } from '@solidjs/router'
import { Loading } from 'solid-js'
import { RouteProgress } from 'solid-route-progress/router'
import { routes } from './routes'
import './app.css'

const Router = createRouter({ routes })

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <RouteProgress />
          <Loading>{props.children}</Loading>
        </>
      )}
    </Router>
  )
}
```

Theme it with custom properties, on `:root` or anywhere else:

```css
:root {
  --sp-color: oklch(0.62 0.19 264); /* or a Tailwind token: var(--color-indigo-500) */
  --sp-height: 2px;
}
```

Hold it for work that is not a navigation. Wrap the app in `<ProgressProvider>`, and `useProgress()` reaches the same bar from anywhere:

```tsx
const progress = useProgress()
progress.track(fetch('/api/items')) // shows the bar until the request settles
```

Without `@solidjs/router`, render `<NavigationProgress />` from `solid-route-progress/navigation` instead. For server rendering, use a bundler that resolves the `solid` export condition, as `@solidjs/vite-plugin` does, Start mode included.

## Documentation

| Page                                                                          | Covers                                                                             |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| [Quick start](https://solid-route-progress.vercel.app/docs/quick-start)       | `@solidjs/router`, Start mode, no router, and driving the bar yourself             |
| [Styling](https://solid-route-progress.vercel.app/docs/styling)               | custom properties, Tailwind utilities, state hooks, custom templates, recipes      |
| [Controller](https://solid-route-progress.vercel.app/docs/controller)         | `createProgress()` options, `start()`, `done()`, `set()`, `track()`, and the types |
| [Components](https://solid-route-progress.vercel.app/docs/components)         | `<Progress>`, `<ProgressProvider>`, `useProgress()`, `<Bar>`                       |
| [Router integration](https://solid-route-progress.vercel.app/docs/router)     | ignored links, navigations that leave the page, actions without a redirect         |
| [Navigation API](https://solid-route-progress.vercel.app/docs/navigation-api) | `<NavigationProgress>`, for apps without a router                                  |
| [Examples](https://solid-route-progress.vercel.app/docs/examples)             | live demos of each API                                                             |

### For AI coding assistants

The package ships these docs as Markdown for the installed version, in `node_modules/solid-route-progress/dist/docs/` (start at `README.md`). To have your agent read them first, add a line to your `AGENTS.md` or `CLAUDE.md`:

```md
Before using solid-route-progress, read node_modules/solid-route-progress/dist/docs/README.md.
```

The site serves the same docs as [`llms.txt`](https://solid-route-progress.vercel.app/llms.txt), [`llms-full.txt`](https://solid-route-progress.vercel.app/llms-full.txt), and a `.md` copy of every page. There is also an [agent skill](skills/solid-route-progress/SKILL.md) for Claude Code, Codex, Cursor and other agents that read skills:

```sh
npx skills add kecan0406/solid-route-progress
```

## Coming from NProgress / BProgress

| There                                            | Here                                                                                                                                |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `minimum`                                        | `--sp-start`                                                                                                                        |
| `trickleSpeed`, `easing`, `speed`                | `--sp-trickle-duration`, `--sp-trickle-easing`, `speed` / `--sp-speed`                                                              |
| `trickle: false`                                 | `trickleTo` equal to `--sp-start`: the bar reveals and waits for `set()` / `done()`                                                 |
| `color`, `height`, `template`                    | `--sp-color`, `--sp-height`, children                                                                                               |
| `showSpinner`, `spinnerPosition`                 | the [spinner recipe](https://solid-route-progress.vercel.app/docs/styling#spinner), placed with your own `top` / `inset-inline-end` |
| `parent`                                         | render the bar [inside the container](https://solid-route-progress.vercel.app/docs/styling#inside-a-container), `class="absolute"`  |
| `direction: 'rtl'`                               | automatic under `dir="rtl"`                                                                                                         |
| `startPosition`, `delay`, `stopDelay`            | `set(n)`, `delay` (default 200 ms), `stopDelay`                                                                                     |
| `shallowRouting`, `targetPreprocessor`           | `shallow`, `filter(to, from)`                                                                                                       |
| `disableSameURL`                                 | built in: navigations the router drops never show a bar                                                                             |
| `data-disable-progress`, `data-prevent-progress` | `data-sp-ignore`                                                                                                                    |
| `promise()`                                      | `track(promise)`; `start()` returns its own release                                                                                 |
| `inc()`, `dec()`, `pause()`, `resume()`          | none: the drift is a CSS transition, so JS holds no current position to step or freeze. Stepwise loads: `set(k / n)`.               |
| `indeterminate`                                  | none: trickling already reads as indeterminate to assistive tech; style `data-state="trickle"` as you like                          |
| `nonce`, `style`, `disableStyle`, `memo`         | not needed: styles are a stylesheet you import, components are plain Solid                                                          |

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, and report security issues as described in [SECURITY.md](SECURITY.md).

## License

MIT
