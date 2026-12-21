import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { default as snapshot } from './data/snapshot.json'
export { site } from './data/site.js'
export { notFound, routes } from './routes.js'
export const render = (route) => renderToString(<StrictMode><App route={route} /></StrictMode>)
