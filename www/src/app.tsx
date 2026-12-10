// @refresh reload
import { MetaProvider } from '@solidjs/meta'
import { Router } from '@solidjs/router'
import { FileRoutes } from '@solidjs/start/router'
import { Suspense } from 'solid-js'
import { ProgressProvider } from 'solid-route-progress'
import { RouteProgress } from 'solid-route-progress/router'
import { BASE } from '~/links'
import { barVars, cfg } from '~/playground'
import './app.css'

export default function App() {
  return (
    <Router
      base={BASE}
      root={(props) => (
        <MetaProvider>
          {/* The site's own bar: route changes, external links and the playground all drive it. */}
          <ProgressProvider speed={cfg.speed}>
            <RouteProgress style={barVars()} />
            <Suspense>{props.children}</Suspense>
          </ProgressProvider>
        </MetaProvider>
      )}
    >
      <FileRoutes />
    </Router>
  )
}
