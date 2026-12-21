// Writes one static HTML file per route, with its own metadata, plus the sitemap.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { notFound, render, routes, site, snapshot } from '../dist-ssr/entry-server.js'

const dist = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', dist), 'utf8')
const manifest = JSON.parse(await readFile(new URL('.vite/manifest.json', dist), 'utf8'))
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const { companyProfile: company, socialLinks } = snapshot
const business = JSON.stringify({
  '@context': 'https://schema.org', '@type': 'LocalBusiness', name: site.name, url: site.url,
  logo: `${site.url}/apple-touch-icon.png`, image: `${site.url}/images/og-image.png`,
  telephone: [company.phoneHref, company.secondaryPhoneHref].map((href) => href.replace('tel:', '')), email: company.email,
  address: { '@type': 'PostalAddress', streetAddress: company.headquarters.replace(/ \(.*$/, ''), addressCountry: 'NG' },
  openingHours: 'Mo-Sa 08:00-18:00', areaServed: { '@type': 'Country', name: 'Nigeria' }, sameAs: socialLinks.filter(({ icon }) => icon !== 'whatsapp').map(({ url }) => url),
}).replace(/</g, '\\u003c')

// The page's own chunks, fetched alongside the main script instead of after it.
function pageChunks(key, found = new Set()) {
  const { file, imports = [], isEntry } = manifest[key]
  if (isEntry || found.has(file)) return found
  found.add(file)
  imports.forEach((item) => pageChunks(item, found))
  return found
}

for (const route of [...routes, notFound]) {
  const missing = route === notFound
  const url = site.url + route.path
  const head = [
    `<title>${escape(route.title)}</title>`,
    `<meta name="description" content="${escape(route.description)}" />`,
    missing ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${escape(site.shortName)}" />`,
    `<meta property="og:title" content="${escape(route.title)}" />`,
    `<meta property="og:description" content="${escape(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${site.url}/images/og-image.png" />`,
    '<meta property="og:locale" content="en_NG" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    ...[...pageChunks(`src/pages/${route.page}.jsx`)].filter((file) => !template.includes(file)).map((file) => `<link rel="modulepreload" crossorigin href="/${file}" />`),
    route.path === '/' ? `<script type="application/ld+json">${business}</script>` : '',
  ].filter(Boolean).join('\n    ')
  const body = await render(route)
  const html = template
    .replace(/<title>.*?<\/title>/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
  await writeFile(new URL(route.path === '/' ? 'index.html' : `.${route.path}.html`, dist), html)
}

const urls = routes.map(({ path }) => `  <url><loc>${site.url}${path}</loc></url>`).join('\n')
await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await rm(new URL('.vite/', dist), { recursive: true })
console.log(`Prerendered ${routes.length + 1} pages`)
