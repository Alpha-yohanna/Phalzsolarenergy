import { StrictMode, startTransition } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/base.css'
import './styles/components.css'
import './styles/pages.css'
import './styles/features.css'
import App from './App.jsx'
import { loadPage, matchRoute } from './routes.js'

const root = document.getElementById('root')

// Production pages are prerendered (see scripts/prerender.mjs); the dev server starts empty.
loadPage(matchRoute(window.location.pathname)).then((route) => {
  const app = <StrictMode><App route={route} /></StrictMode>
  if (root.firstElementChild) {
    // As a transition, React works in short slices, so taps and scrolling are never held up.
    startTransition(() => { hydrateRoot(root, app) })
  } else {
    document.title = route.title
    createRoot(root).render(app)
  }
})
