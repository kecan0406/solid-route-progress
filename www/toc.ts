import GithubSlugger from 'github-slugger'
import type { Plugin } from 'vite'
import { DOC_PAGES } from './src/docs.ts'

export interface Heading {
  id: string
  text: string
}

const docsDir = new URL('./src/routes/(site)/docs/', import.meta.url)

/**
 * The `##` headings of an `.mdx` page, with the ids `rehype-slug` gives them: the heading's text
 * (inline code, links and emphasis unwrapped) through the same slugger. `checkToc` fails the
 * build if the two ever disagree.
 */
export function headingsOf(source: string): Heading[] {
  const slugger = new GithubSlugger()
  const headings: Heading[] = []
  let fenced = false
  for (const line of source.split('\n')) {
    if (line.startsWith('```')) fenced = !fenced
    // every heading takes a slug, so a repeated `###` still shifts a later `##`'s suffix
    const [, hashes, raw] = (!fenced && /^(#{1,6}) (.+)$/.exec(line)) || []
    if (!hashes || !raw) continue
    const text = raw
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/`([^`]*)`/g, '$1')
      .replace(/(\*\*|__|\*|_)(.+?)\1/g, '$2')
      .trim()
    const id = slugger.slug(text)
    if (hashes === '##') headings.push({ id, text })
  }
  return headings
}

/** `virtual:doc-toc`: each docs page's `##` headings by its `href`, for the sidebar's page outline. */
export function toc(): Plugin {
  const id = 'virtual:doc-toc'

  return {
    name: 'doc-toc',
    resolveId: (source) => (source === id ? `\0${id}` : undefined),
    async load(loaded) {
      if (loaded !== `\0${id}`) return
      const entries = await Promise.all(
        DOC_PAGES.map(async (page) => {
          const path = decodeURIComponent(new URL(`${page.file}.mdx`, docsDir).pathname)
          this.addWatchFile(path)
          return [page.href, headingsOf(await this.fs.readFile(path, { encoding: 'utf8' }))]
        }),
      )
      return `export default ${JSON.stringify(Object.fromEntries(entries))}`
    },
  }
}

interface HastNode {
  type: string
  tagName?: string
  properties?: { id?: unknown }
  children?: HastNode[]
}

/**
 * A rehype step after `rehype-slug`: throws when a page's `<h2>` ids differ from what
 * `headingsOf` read from its source, so the sidebar outline never links to a missing id.
 */
export function checkToc() {
  return (tree: HastNode, file: { path?: string; value: unknown }) => {
    const ids: string[] = []
    const walk = (node: HastNode) => {
      if (node.type === 'element' && node.tagName === 'h2') ids.push(String(node.properties?.id))
      else node.children?.forEach(walk)
    }
    walk(tree)
    const expected = headingsOf(String(file.value)).map((heading) => heading.id)
    if (ids.join('\n') !== expected.join('\n'))
      throw new Error(
        `${file.path}: the sidebar outline expects h2 ids [${expected}], the page has [${ids}]`,
      )
  }
}
