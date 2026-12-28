import { Writable } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { AuthProvider } from './lib/auth/AuthProvider.jsx'
import { getLastSeo, setLastSeo } from './components/seo/seoRegistry'

/**
 * Build-time-only entry point used by scripts/prerender.mjs to render each
 * known route to static HTML, so GitHub Pages serves a real file (and a
 * real 200) for every route instead of only the client-rendered "/".
 * Never shipped to the browser — main.jsx is the actual client entry, and
 * every route/component it renders is identical either way.
 *
 * Every non-home page is React.lazy()-loaded (see App.jsx) to keep the
 * client bundle split, which means the lazy import must resolve before
 * there's any page content to render. renderToString can't wait for that —
 * it has no Suspense support and aborts to an empty fallback. Waiting for
 * onAllReady from renderToPipeableStream is what actually resolves the
 * lazy import before collecting the HTML.
 */
export function render(url) {
  // Reset per route: een pagina die zelf geen <Seo> rendert (bv. achter
  // RequireAuth, die zonder ingelogde gebruiker niets toont) erfde anders
  // de titel en robots van de vorige route. /MJOP-Tool kreeg zo
  // "Algemene voorwaarden" + "index, follow".
  setLastSeo(null)
  return new Promise((resolve, reject) => {
    let html = ''
    const { pipe } = renderToPipeableStream(
      <StaticRouter location={url}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </StaticRouter>,
      {
        // Zonder deze grens zet React de inhoud van een grote pagina niet in
        // <main>, maar in een <div hidden> onderaan, die pas met JavaScript
        // op zijn plek komt. Crawlers zonder JavaScript zien dan een lege
        // pagina. Hier wordt niets gestreamd, dus alles mag direct inline.
        progressiveChunkSize: Infinity,
        onAllReady() {
          const collector = new Writable({
            write(chunk, _encoding, callback) {
              html += chunk
              callback()
            },
            final(callback) {
              resolve({ html, seo: getLastSeo() })
              callback()
            },
          })
          pipe(collector)
        },
        onError(error) {
          reject(error)
        },
      },
    )
  })
}
