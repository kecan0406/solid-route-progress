import {
  siBun,
  siClaude,
  siCreativecommons,
  siDeno,
  siGithub,
  siMarkdown,
  siMdnwebdocs,
  siNpm,
  siPnpm,
  siSolid,
  siStackblitz,
  siYarn,
} from 'simple-icons'

/**
 * Each package manager's mark, from Simple Icons, and the color it takes while its tab is picked.
 * Bun's and Deno's marks are black, so they follow the text color instead. The colors live in
 * `app.css`, which tunes them for contrast in both schemes.
 */
export const BRANDS: Record<string, { path: string; color: string }> = {
  npm: { path: siNpm.path, color: 'var(--brand-npm)' },
  pnpm: { path: siPnpm.path, color: 'var(--brand-pnpm)' },
  yarn: { path: siYarn.path, color: 'var(--brand-yarn)' },
  bun: { path: siBun.path, color: 'currentColor' },
  deno: { path: siDeno.path, color: 'currentColor' },
}

/**
 * The other marks the site sets beside a name, as Simple Icons paths drawn in the text color:
 * a link to GitHub or npm, the assistant a page opens in, the Markdown a page copies, a license.
 * Simple Icons carries no OpenAI mark, so "Open in ChatGPT" goes without one.
 */
export const MARKS = {
  github: siGithub.path,
  npm: siNpm.path,
  claude: siClaude.path,
  markdown: siMarkdown.path,
  stackblitz: siStackblitz.path,
  solid: siSolid.path,
  mdn: siMdnwebdocs.path,
  creativecommons: siCreativecommons.path,
} as const

/** Hosts a docs link may point at, and the mark it then carries before its text. */
const HOSTS: Record<string, string> = {
  'github.com': MARKS.github,
  'npmjs.com': MARKS.npm,
  'stackblitz.com': MARKS.stackblitz,
  'solidjs.com': MARKS.solid,
  'docs.solidjs.com': MARKS.solid,
  'developer.mozilla.org': MARKS.mdn,
}

/** The mark of the site `href` points at, if it is one of `HOSTS`. */
export function markOf(href: string | undefined): string | undefined {
  if (!href || !/^https?:\/\//.test(href)) return undefined
  return HOSTS[new URL(href).hostname.replace(/^www\./, '')]
}
