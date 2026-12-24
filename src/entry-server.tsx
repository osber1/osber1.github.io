import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App'

/** Used by scripts/create-pages.mjs to write the HTML of one page. It waits for lazy content such as a post body. */
export async function renderPage(path: string) {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
    { progressiveChunkSize: Infinity, onError: error => { throw error } }, // keeps the post body in place instead of moving it in with a script
  )
  return new Response(prelude).text()
}
