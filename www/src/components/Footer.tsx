import { MARKS } from '~/brands'
import { BrandIcon } from '~/components/Icons'
import { LogoMark } from '~/components/LogoMark'
import { NPM, REPO } from '~/links'

const LINK = 'underline underline-offset-4 hover:text-foreground'

/** The site shell's footer (`routes/(site).tsx`): license, the site's pages, and the version. */
export function Footer() {
  return (
    <footer class="page-container text-[13px] text-muted-foreground">
      <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border py-6">
        <a href="/" class="flex items-center gap-2 font-semibold text-foreground">
          <LogoMark />
          solid-route-progress
        </a>
        <span>MIT</span>
        <a href="/docs" class={LINK}>
          Docs
        </a>
        <a href="/showcase" class={LINK}>
          Showcase
        </a>
        <a href={REPO} class={`${LINK} inline-flex items-center gap-1.5`}>
          <BrandIcon path={MARKS.github} size={12} />
          GitHub
        </a>
        <a href={NPM} class={`${LINK} inline-flex items-center gap-1.5`}>
          <BrandIcon path={MARKS.npm} size={13} />
          npm
        </a>
        <a href="https://github.com/orioncactus/pretendard/blob/main/LICENSE" class={LINK}>
          Pretendard (OFL 1.1)
        </a>
        <a href="https://github.com/yarnpkg/assets" class={LINK}>
          Yarn logo (CC BY 4.0)
        </a>
        <span class="ml-auto font-mono text-[11px]">v{__SP_VERSION__}</span>
      </div>
    </footer>
  )
}
