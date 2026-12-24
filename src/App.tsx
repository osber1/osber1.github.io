import { Component, type MouseEvent, type ReactNode } from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import BlogPage from './pages/BlogPage'
import PostPage from './pages/PostPage'
import ProjectsPage from './pages/ProjectsPage'
import LinksPage from './pages/LinksPage'
import NotFound from './pages/NotFound'
import { usePageTransition } from './hooks/usePageTransition'
import { useReveal } from './hooks/useReveal'
import { useScrollPosition } from './hooks/useScrollPosition'
import { ErrorBand } from './pages/PageBand'

class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null }
  static getDerivedStateFromError(error: Error) {
    return { error }
  }
  componentDidCatch(error: Error) {
    console.error(error)
    // A full reload recovers from a failed client-side navigation; do it once only.
    try {
      const last = Number(sessionStorage.getItem('crash-reload') || 0)
      if (Date.now() - last > 10000) {
        sessionStorage.setItem('crash-reload', String(Date.now()))
        window.location.reload()
      }
    } catch {}
  }
  render() {
    if (!this.state.error) return this.props.children
    return (
      <ErrorBand title="Something went wrong" lead="Reload the page, or go back home." detail={String(this.state.error.stack || this.state.error)}>
        <a className="pill pill--primary" href="/">Back home</a>
      </ErrorBand>
    )
  }
}

// Moves focus only: following the link would add a history entry.
function skipToContent(e: MouseEvent) {
  const main = document.getElementById('main')
  if (!main) return
  e.preventDefault()
  main.tabIndex = -1
  main.focus()
}

export default function App() {
  const location = usePageTransition()
  const { pathname } = location
  useScrollPosition(location)
  useReveal(pathname)
  return (
    <>
      <a className="skip-link" href="#main" onClick={skipToContent}>Skip to content</a>
      <Header shownPath={pathname} />
      <ErrorBoundary key={pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<PostPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/links" element={<LinksPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
      <Footer />
    </>
  )
}
