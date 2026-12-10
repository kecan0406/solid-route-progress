import { Link } from '@solidjs/meta'
import { useLocation, type RouteSectionProps } from '@solidjs/router'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, For, onFlush, onSettled, Show } from 'solid-js'
import toc from 'virtual:doc-toc'
import { MARKS, markOf } from '~/brands'
import { CodeBlock } from '~/components/CodeBlock'
import { BrandIcon } from '~/components/Icons'
import { PageMeta } from '~/components/PageMeta'
import { breadcrumbs, type Crumb, StructuredData } from '~/components/StructuredData'
import { DOC_PAGES, DOCS, type DocPage, markdownPath, neighbors, V1_SITE } from '~/docs'
import { REPO } from '~/links'
import { MDXProvider } from '~/mdx'
import type { Heading } from '../../../toc'

const DOCS_CRUMB: Crumb = { name: 'Docs', path: '/docs' }

/** A section counts as read once its heading scrolls above this line, in px from the top. */
const SPY_LINE = 120

/**
 * Docs layout, inside the site shell: the sidebar, with the current page's sections under it, and the MDX page. On
 * narrow screens the sidebar folds into a menu pinned to the top. The router claims the plain
 * links inside pages; code blocks get a copy button, `##` headings a link to themselves.
 */
export default function Docs(props: RouteSectionProps) {
  const location = useLocation()
  const current = () => DOC_PAGES.find((page) => page.href === location.pathname.replace(/\/$/, ''))
  const headings = () => toc[current()?.href ?? ''] ?? []
  const [section, setSection] = createSignal<string>()
  const [menuOpen, setMenuOpen] = createSignal(false)

  // The section being read: the last heading above the line, or the last one at the page's end.
  let frame = 0
  const spy = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      const found = [...document.querySelectorAll<HTMLElement>('article h2[id]')]
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      const read = atEnd
        ? found.at(-1)
        : found.findLast((heading) => heading.getBoundingClientRect().top <= SPY_LINE)
      setSection(read?.id)
    })
  }
  createEffect(
    () => location.pathname,
    () => spy(),
  )
  onSettled(() => {
    addEventListener('scroll', spy, { passive: true })
    addEventListener('resize', spy)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', spy)
      removeEventListener('resize', spy)
    }
  })

  // A pick closes the menu at once, even while the router holds the navigation's writes.
  const closeOnPick = (event: MouseEvent) => {
    if ((event.target as Element).closest('a')) onFlush(() => setMenuOpen(false))
  }

  return (
    <>
      <Show when={current()}>
        {(page) => (
          <>
            <PageMeta
              title={`${page().title} · solid-route-progress`}
              description={page().description}
              path={page().href}
            />
            <StructuredData
              graph={[
                breadcrumbs(
                  page().href === DOCS_CRUMB.path
                    ? [DOCS_CRUMB]
                    : [DOCS_CRUMB, { name: page().title, path: page().href }],
                ),
              ]}
            />
            {/* the Markdown twin; `Document.tsx` links the llms.txt that indexes it */}
            <Link rel="alternate" type="text/markdown" href={markdownPath(page().href)} />
          </>
        )}
      </Show>
      <DocsMenu
        open={menuOpen()}
        onToggle={() => setMenuOpen(!menuOpen())}
        onClose={() => setMenuOpen(false)}
        page={current()}
      >
        <div onClick={closeOnPick}>
          <DocsNav page={current()} headings={headings()} section={section()} />
        </div>
      </DocsMenu>
      <div class="grid gap-8 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12">
        <nav
          aria-label="Documentation"
          class="hidden lg:sticky lg:top-10 lg:block lg:max-h-[calc(100dvh-5rem)] lg:self-start lg:overflow-y-auto"
        >
          <DocsNav page={current()} headings={headings()} section={section()} />
        </nav>
        <main class="min-w-0">
          <article class="doc">
            <Show when={current()}>{(page) => <PageActions href={page().href} />}</Show>
            <MDXProvider components={{ pre: CodeBlock, h2: SectionHeading, a: DocLink }}>
              {props.children}
            </MDXProvider>
          </article>
          <Show when={current()}>{(page) => <PageFooter page={page()} />}</Show>
        </main>
      </div>
    </>
  )
}

const NAV_LINK =
  'block rounded-lg px-2.5 py-1.5 text-[13.5px] text-muted-foreground hover:bg-muted hover:text-foreground aria-[current=page]:bg-muted aria-[current=page]:font-medium aria-[current=page]:text-foreground'

/** The docs by group, with the current page's sections listed under it. */
function DocsNav(props: { page?: DocPage; headings: Heading[]; section?: string }) {
  return (
    <For each={DOCS}>
      {(group) => (
        <div class="mb-6 last:mb-0 lg:mb-7">
          <p class="mb-2 font-mono text-[9.5px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
            {group.group}
          </p>
          <ul class="space-y-0.5">
            <For each={group.pages}>
              {(page) => (
                <li>
                  <a href={page.href} class={NAV_LINK}>
                    {page.title}
                  </a>
                  <Show when={props.page?.href === page.href && props.headings.length > 0}>
                    <ul
                      aria-label="On this page"
                      class="my-1 ml-2.5 space-y-px border-l border-border"
                    >
                      <For each={props.headings}>
                        {(heading) => (
                          <li>
                            {/* `false` is authored, so the router keeps its `page` off these hash links */}
                            <a
                              href={`#${heading.id}`}
                              aria-current={props.section === heading.id ? 'location' : 'false'}
                              class="-ml-px block border-l border-transparent py-1 pr-2 pl-3 text-[12.5px] leading-snug text-muted-foreground hover:text-foreground aria-[current=location]:border-foreground aria-[current=location]:text-foreground"
                            >
                              {heading.text}
                            </a>
                          </li>
                        )}
                      </For>
                    </ul>
                  </Show>
                </li>
              )}
            </For>
          </ul>
        </div>
      )}
    </For>
  )
}

/**
 * Below `lg`, the sidebar is a menu pinned to the top: its button names the page, and it closes on
 * a pick, a tap outside, or Escape.
 */
function DocsMenu(props: {
  open: boolean
  onToggle: () => void
  onClose: () => void
  page?: DocPage
  children: JSX.Element
}) {
  let bar!: HTMLDivElement
  const group = () => DOCS.find((group) => group.pages.includes(props.page!))?.group

  onSettled(() => {
    const close = (event: PointerEvent | KeyboardEvent) => {
      if (
        event instanceof KeyboardEvent
          ? event.key === 'Escape'
          : !bar.contains(event.target as Node)
      )
        props.onClose()
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  })

  return (
    <div
      ref={bar}
      class="sticky top-0 z-20 -mx-(--gutter) -mt-6 mb-6 border-y border-border bg-background px-(--gutter) lg:hidden"
    >
      <button
        type="button"
        aria-expanded={props.open ? 'true' : 'false'}
        aria-controls="docs-menu"
        onClick={() => props.onToggle()}
        class="flex w-full items-center gap-2.5 py-3 text-left text-[13.5px]"
      >
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          class="flex-none text-muted-foreground"
        >
          <path d="M4 6h16M4 12h16M4 18h10" />
        </svg>
        <span class="min-w-0 truncate">
          <Show when={group()} fallback={<span class="font-medium">Docs</span>}>
            <span class="text-muted-foreground">{group()}</span>
            <span class="mx-1.5 text-muted-foreground">›</span>
            <span class="font-medium">{props.page!.title}</span>
          </Show>
        </span>
        <svg
          aria-hidden="true"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          class={`ml-auto flex-none text-muted-foreground transition-transform ${props.open ? 'rotate-180' : ''}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <nav
        id="docs-menu"
        aria-label="Documentation"
        hidden={!props.open}
        class="absolute inset-x-0 top-full max-h-[calc(100dvh-7rem)] overflow-y-auto border-b border-border bg-background px-(--gutter) pt-2 pb-5 shadow-lg"
      >
        {props.children}
      </nav>
    </div>
  )
}

/** A link in a page; one to a site `brands.ts` knows (GitHub, npm, StackBlitz, ...) leads with its mark. */
function DocLink(props: JSX.AnchorHTMLAttributes<HTMLAnchorElement>) {
  // the 1.x docs share this origin but are another app, so the router must not take the click
  const v1 = () =>
    typeof props.href === 'string' && props.href.startsWith(`${__SP_SITE__}${V1_SITE}/`)
  return (
    <a {...props} rel={v1() ? 'external' : props.rel}>
      <Show when={typeof props.href === 'string' && markOf(props.href)}>
        {(mark) => <BrandIcon path={mark()} size={13} class="mr-1 inline-block align-[-0.1em]" />}
      </Show>
      {props.children}
    </a>
  )
}

/** A `##` heading with a link to itself, shown on hover or focus. */
function SectionHeading(props: JSX.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2 {...props}>
      {props.children}
      <a href={`#${props.id}`} aria-current="false" class="section-link">
        <span aria-hidden="true">#</span>
        <span class="sr-only">Link to this section</span>
      </a>
    </h2>
  )
}

/** The previous and next page in reading order, and where to edit this one. */
function PageFooter(props: { page: DocPage }) {
  const pages = () => neighbors(props.page.href)
  const CARD =
    'flex flex-col gap-0.5 rounded-lg border border-border px-4 py-3 hover:border-muted-foreground/50 hover:bg-muted'

  return (
    <footer class="mt-14 border-t border-border pt-6">
      <nav aria-label="Pages" class="grid gap-3 sm:grid-cols-2">
        <Show when={pages().prev}>
          {(prev) => (
            <a href={prev().href} rel="prev" class={CARD}>
              <span class="text-[12px] text-muted-foreground">← Previous</span>
              <span class="text-[14.5px] font-medium">{prev().title}</span>
            </a>
          )}
        </Show>
        <Show when={pages().next}>
          {(next) => (
            <a href={next().href} rel="next" class={`${CARD} text-right sm:col-start-2`}>
              <span class="text-[12px] text-muted-foreground">Next →</span>
              <span class="text-[14.5px] font-medium">{next().title}</span>
            </a>
          )}
        </Show>
      </nav>
      <a
        href={`${REPO}/edit/main/www/src/routes/(site)/docs/${props.page.file}.mdx`}
        class="mt-6 inline-flex items-center gap-1.5 text-[13px] text-muted-foreground underline underline-offset-4 hover:text-foreground"
      >
        <BrandIcon path={MARKS.github} size={13} />
        Edit this page on GitHub
      </a>
    </footer>
  )
}

/** Hands the page to an assistant: its Markdown on the clipboard, or a chat that reads its `.md` copy. */
function PageActions(props: { href: string }) {
  const prompt = () =>
    encodeURIComponent(
      `Read ${__SP_SITE__}${markdownPath(props.href)}, I want to ask questions about it.`,
    )
  const chats = () => [
    { name: 'Claude', href: `https://claude.ai/new?q=${prompt()}`, mark: MARKS.claude },
    { name: 'ChatGPT', href: `https://chatgpt.com/?hints=search&prompt=${prompt()}` },
  ]

  return (
    <div class="float-right mt-1.5 ml-4 flex gap-1.5">
      <CopyMarkdown href={props.href} />
      <For each={chats()}>
        {(chat) => (
          <a
            href={chat.href}
            target="_blank"
            rel="noopener noreferrer"
            class={`${ACTION} text-muted-foreground no-underline hover:text-foreground`}
          >
            <Show when={chat.mark}>{(mark) => <BrandIcon path={mark()} size={11} />}</Show>
            Open in {chat.name}
          </a>
        )}
      </For>
    </div>
  )
}

const ACTION =
  'inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-2 py-1 font-mono text-[10.5px] font-medium'

/** Copies the page as Markdown, for pasting into an assistant. */
function CopyMarkdown(props: { href: string }) {
  const [copied, setCopied] = createSignal(false)

  const copy = async () => {
    // Safari only writes to the clipboard inside the click, so it gets the pending text, not the
    // fetched one. The page URL answers Markdown to this Accept header (`src/middleware.ts`).
    const href = props.href
    const text = fetch(href, { headers: { Accept: 'text/markdown' } }).then(async (res) => {
      if (!res.ok) throw new Error(`${res.status} ${href}`)
      return new Blob([await res.text()], { type: 'text/plain' })
    })
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'text/plain': text })])
    } catch {
      return
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1200)
  }

  return (
    <button
      type="button"
      onClick={copy}
      class={`${ACTION} ${copied() ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
    >
      <BrandIcon path={MARKS.markdown} size={12} />
      {copied() ? 'copied' : 'Copy Markdown'}
    </button>
  )
}
