import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/base.css'
import './styles/components.css'
import './styles/pages.css'
import './styles/features.css'
import App from './App.jsx'
import { matchRoute } from './routes.js'

const root = document.getElementById('root')
const route = matchRoute(window.location.pathname)
const app = <StrictMode><App route={route} /></StrictMode>

// Production pages are prerendered (see scripts/prerender.mjs); the dev server starts empty.
if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  document.title = route.title
  createRoot(root).render(app)
}
