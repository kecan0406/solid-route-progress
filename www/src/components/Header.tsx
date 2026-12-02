import { useLocation } from '@solidjs/router'
import { createSignal, onSettled, Show } from 'solid-js'
import { MARKS } from '~/brands'
import { BrandIcon } from '~/components/Icons'
import { LogoMark } from '~/components/LogoMark'
import { v1Page } from '~/docs'
import { NPM, REPO } from '~/links'

const LINK =
  'rounded-lg px-3 py-2.5 text-[14px] font-medium text-muted-foreground hover:text-foreground'

const effectiveDark = () =>
  document.documentElement.dataset.theme
    ? document.documentElement.dataset.theme === 'dark'
    : !window.matchMedia('(prefers-color-scheme: light)').matches

export function Header() {
  const [dark, setDark] = createSignal(true)
  onSettled(() => {
    setDark(effectiveDark())
  })

  const toggle = () => {
    const next = dark() ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('sp-theme', next)
    } catch {
      /* private mode */
    }
    setDark(next === 'dark')
  }

  return (
    <header class="flex flex-wrap items-center gap-x-3.5 gap-y-1 py-3">
      <a href="/" class="flex items-center gap-2.5 whitespace-nowrap">
        <LogoMark />
        <span class="text-[19px] font-semibold tracking-tight">solid-route-progress</span>
      </a>
      <VersionMenu />
      <nav class="ml-auto flex items-center gap-1">
        <a href="/docs" class={`${LINK} data-active:text-foreground`}>
          Docs
        </a>
        <a href="/showcase" class={`${LINK} data-active:text-foreground`}>
          Showcase
        </a>
        {/* on phones the marks stand alone, their names left to screen readers */}
        <a href={REPO} class={`${LINK} flex items-center gap-1.5`}>
          <BrandIcon path={MARKS.github} />
          <span class="max-sm:sr-only">GitHub</span>
        </a>
        <a href={NPM} class={`${LINK} flex items-center gap-1.5`}>
          <BrandIcon path={MARKS.npm} size={16} />
          <span class="max-sm:sr-only">npm</span>
        </a>
        <button
          type="button"
          onClick={toggle}
          aria-label="Toggle theme"
          class="grid size-10 place-items-center rounded-lg border border-border text-muted-foreground hover:text-foreground"
        >
          <Show
            when={dark()}
            fallback={
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            }
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4" />
            </svg>
          </Show>
        </button>
      </nav>
    </header>
  )
}

const MENU_ITEM =
  'flex items-baseline justify-between gap-4 rounded-md px-2.5 py-1.5 hover:bg-muted hover:text-foreground'

/**
 * The docs line picker: this site is 2.x, and 1.x (Solid 1) opens the same page on its own
 * site. Closes on a pick, a click outside, or Escape.
 */
function VersionMenu() {
  const location = useLocation()
  let menu!: HTMLDetailsElement

  onSettled(() => {
    const close = (event: PointerEvent | KeyboardEvent) => {
      if (!menu.open) return
      if (event instanceof KeyboardEvent) {
        if (event.key !== 'Escape') return
        menu.open = false
        menu.querySelector('summary')!.focus()
      } else if (!menu.contains(event.target as Node)) menu.open = false
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  })

  return (
    <details ref={menu} class="group relative">
      <summary
        aria-label={`Version ${__SP_VERSION__}, switch docs version`}
        class="flex cursor-pointer list-none items-center gap-1 rounded-md border border-border px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground select-none hover:text-foreground [&::-webkit-details-marker]:hidden"
      >
        v{__SP_VERSION__}
        <svg
          aria-hidden="true"
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="transition-transform group-open:rotate-180"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <div
        onClick={(event) => {
          if ((event.target as Element).closest('a')) menu.open = false
        }}
        class="absolute top-full left-0 z-20 mt-1.5 flex w-56 flex-col rounded-lg border border-border bg-background p-1 text-[13px] text-muted-foreground shadow-lg"
      >
        <p class="flex items-baseline justify-between gap-4 px-2.5 py-1.5 font-medium text-foreground">
          2.x · Solid 2<span class="font-mono text-[11px] text-muted-foreground">this site</span>
        </p>
        <a href={v1Page(location.pathname)} class={MENU_ITEM}>
          1.x · Solid 1<span aria-hidden="true">↗</span>
        </a>
        <hr class="my-1 border-border" />
        <a href={`${REPO}/blob/main/CHANGELOG.md`} class={MENU_ITEM}>
          <span class="flex items-center gap-2">
            <BrandIcon path={MARKS.github} size={12} />
            Changelog
          </span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </details>
  )
}
