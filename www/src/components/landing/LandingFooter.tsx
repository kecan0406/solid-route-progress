import { For, Show } from 'solid-js'
import { MARKS } from '~/brands'
import { BrandIcon } from '~/components/Icons'
import { LogoMark } from '~/components/LogoMark'
import { V1_SITE } from '~/docs'
import { NPM, REPO } from '~/links'

const COLUMNS: {
  title: string
  links: { label: string; href: string; external?: boolean; mark?: string }[]
}[] = [
  {
    title: 'Docs',
    links: [
      { label: 'Introduction', href: '/docs' },
      { label: 'Quick start', href: '/docs/quick-start' },
      { label: 'Styling', href: '/docs/styling' },
      { label: 'Examples', href: '/docs/examples' },
    ],
  },
  {
    title: 'API',
    links: [
      { label: 'Controller', href: '/docs/controller' },
      { label: 'Components', href: '/docs/components' },
      { label: 'Router integration', href: '/docs/router' },
      { label: 'Navigation API', href: '/docs/navigation-api' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'Showcase', href: '/showcase' },
      { label: 'GitHub', href: REPO, mark: MARKS.github },
      { label: 'npm', href: NPM, mark: MARKS.npm },
      // a separate app and a file, not routes: `rel="external"` keeps the router's hands off them
      { label: '1.x docs', href: `${V1_SITE}/docs`, external: true },
      { label: 'llms.txt', href: '/llms.txt', external: true },
    ],
  },
]

const CREDIT = 'transition-colors hover:text-light'

/** The landing's footer: the docs, the API pages and the project, on a dark panel. */
export function LandingFooter() {
  return (
    <footer class="flex flex-col items-center rounded-3xl bg-panel px-5 pt-16 pb-10 ring-1 ring-light/6 ring-inset md:rounded-[32px] md:px-12">
      <div class="grid w-full max-w-page grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-8 text-[14.5px] font-[450]">
        <For each={COLUMNS}>
          {(column) => (
            <nav aria-label={column.title}>
              <h2 class="mb-4 text-[14px] font-medium text-light">{column.title}</h2>
              <ul class="flex flex-col gap-3 text-light/70">
                <For each={column.links}>
                  {(link) => (
                    <li>
                      <a
                        href={link.href}
                        rel={link.external ? 'external' : undefined}
                        class="inline-flex items-center gap-2 transition-colors hover:text-light"
                      >
                        <Show when={link.mark}>{(mark) => <BrandIcon path={mark()} />}</Show>
                        {link.label}
                      </a>
                    </li>
                  )}
                </For>
              </ul>
            </nav>
          )}
        </For>
      </div>
      <div class="mt-14 flex w-full max-w-page flex-wrap items-center gap-4 border-t border-light/8 pt-6 text-[13px] text-light/70">
        <span class="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-light">
          <LogoMark />
          solid-route-progress
        </span>
        <span>
          MIT ·{' '}
          <a href="https://github.com/orioncactus/pretendard/blob/main/LICENSE" class={CREDIT}>
            Pretendard (OFL 1.1)
          </a>{' '}
          ·{' '}
          <a href="https://github.com/yarnpkg/assets" class={CREDIT}>
            Yarn logo (CC BY 4.0)
          </a>
        </span>
        <span class="ml-auto font-mono text-[12px]">v{__SP_VERSION__}</span>
      </div>
    </footer>
  )
}
