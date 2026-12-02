import { createProgress } from 'solid-route-progress'
import { Drift } from '~/components/landing/Drift'
import { Hero } from '~/components/landing/Hero'
import { Install } from '~/components/landing/Install'
import { LandingFooter } from '~/components/landing/LandingFooter'
import { Numbers } from '~/components/landing/Numbers'
import { Playground } from '~/components/landing/Playground'
import { WaysIn } from '~/components/landing/WaysIn'
import { PageMeta } from '~/components/PageMeta'
import { sourceCode, StructuredData, website } from '~/components/StructuredData'

const DESCRIPTION =
  'Web-native, CSS-driven route progress bar for SolidJS. The loading drift is one CSS transition, themeable from any stylesheet.'

export default function Landing() {
  // The demo's own controller: the window's bar, the stage's bars and the inspector follow it, and
  // only the demo window holds it. The site's bar (App.tsx) is left to real navigations. No reveal
  // delay: the demo's first load starts on arrival, and its bar should be there with it.
  const demo = createProgress({ delay: 0 })

  return (
    // `data-landing` turns the page dark whatever the theme (app.css)
    <div
      data-landing=""
      class="flex flex-col gap-2 bg-stage p-2 text-[16px] leading-[1.5] text-light md:gap-6 md:p-6"
    >
      {/* the title says what people search for; the hero's headline keeps "Progress, drawn in CSS." */}
      <PageMeta
        title="solid-route-progress · Route progress bar for SolidJS"
        description={DESCRIPTION}
        path="/"
      />
      <StructuredData graph={[website(), sourceCode(DESCRIPTION)]} />
      <main class="flex flex-col gap-2 md:gap-6">
        <Hero demo={demo} />
        <Numbers />
        <WaysIn />
        <Playground />
        <Drift />
        <Install />
      </main>
      <LandingFooter />
    </div>
  )
}
