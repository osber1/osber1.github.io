import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import '@fontsource/sora/400.css'
import '@fontsource/sora/600.css'
import '@fontsource/sora/700.css'
import '@fontsource/ubuntu/400.css'
import '@fontsource-variable/geist-mono'
import './styles/tokens.css'
import './styles/base.css'
import './styles/header.css'
import './styles/footer.css'
import './styles/home-top.css'
import './styles/laptop.css'
import './styles/home-work.css'
import './styles/home-about.css'
import './styles/home-bottom.css'
import './styles/pages.css'
import './styles/prose.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
// create-pages.mjs fills each page with its HTML. 404.html and the dev server start empty.
if (root.dataset.path === window.location.pathname) hydrateRoot(root, app)
else createRoot(root).render(app)
