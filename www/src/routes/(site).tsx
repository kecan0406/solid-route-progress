import type { RouteSectionProps } from '@solidjs/router'
import { Footer } from '~/components/Footer'
import { Header } from '~/components/Header'

/**
 * The shell of every page but the landing: the header, the page on the shared rail, and the
 * footer held to the bottom of short pages. Routes inside `(site)/` bring only their content.
 */
export default function Site(props: RouteSectionProps) {
  return (
    <div class="flex min-h-dvh flex-col">
      <div class="page-container">
        <Header />
      </div>
      <div class="page-container flex-1 pt-6 pb-16 lg:pt-10">{props.children}</div>
      <Footer />
    </div>
  )
}
