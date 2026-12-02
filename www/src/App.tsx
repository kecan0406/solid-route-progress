import { createRouter, intentPreload } from '@solidjs/router'
import { fileRoutes } from '@solidjs/router/fs'
import { Loading, onSettled } from 'solid-js'
import { ProgressProvider } from 'solid-route-progress'
import { RouteProgress } from 'solid-route-progress/router'
import { pageRoutes } from 'virtual:file-routes'
import { barStyle, neutral } from '~/playground'
import './app.css'

const Router = createRouter({ routes: fileRoutes(pageRoutes), preloadLinks: intentPreload() })

export default function App() {
  // The rest of Pretendard, off the critical path (see `fonts.css` and `Document.tsx`).
  onSettled(() => {
    void import('./fonts.css')
  })

  return (
    <Router>
      {(props) => (
        // The site's own bar: route changes and external links drive it, the landing's swatches paint it.
        <ProgressProvider>
          <RouteProgress
            class="site-progress"
            data-neutral={neutral() ? '' : undefined}
            style={barStyle()}
          />
          <Loading>{props.children}</Loading>
        </ProgressProvider>
      )}
    </Router>
  )
}
