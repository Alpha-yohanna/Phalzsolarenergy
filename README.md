# Phalz Solar Energy Ltd website

React 19 and Vite, plain CSS, no other runtime dependencies. Every page is prerendered to static HTML, then becomes interactive in the browser.

## Run it

```
npm install
npm run dev       # development, http://localhost:5173
npm run build     # production files in dist/
npm run preview   # serve the build, http://localhost:4173
npm run lint
```

## The backend

Prices, promo deals, maintenance plans, bank accounts, support channels, staff-managed photos, quotation sizing, the AI assistant and all forms use the existing Phalz backend. Its source code is **not** in this project. The site calls these paths on its own domain:

| Path | Used for |
| --- | --- |
| `GET /api/public-state` | Company details, deals, maintenance plans, prices, photos |
| `POST /api/quote-calculate` | System sizing and itemised quotation |
| `POST /api/chat` | AI assistant |
| `POST /api/lead` | Contact and support form |
| `POST /api/support-ticket` | Payment alerts, generated quotations, chat escalations |
| `POST /api/newsletter` | Newsletter sign-up |

**When deploying, `/api/*` (and any folder staff-uploaded photos are served from) must keep reaching that backend.** If the backend is unreachable, pages still show the details in `src/data/snapshot.json`. Quotations and forms show an error with a WhatsApp alternative. Bank accounts are in `src/data/banks.js`; dashboard changes to them do not reach this site.

`npm run dev` and `npm run preview` forward `/api` to the live site (see `vite.config.js`), so **a form submitted locally reaches the real staff dashboard.**

## Deploy

Upload `dist/` to a static host that serves `/about` from `about.html` and unknown paths from `404.html`, with `/api/*` routed as above. `vercel.json` does this on Vercel.

## Where things are

- `src/data/`: page content (services, projects, packages, FAQs, products, departments, calculator appliances)
- `src/pages/`, `src/routes.js`: one file per page, with its title and description
- `src/components/SiteProvider.jsx`: loads live data and shares it with every page
- `src/lib/load.js`: calculator load figures, using the same formulas as the original site
- `src/lib/images.js`: photo file names, and substitutes for three photos that are damaged on the live site
- `src/styles/`: styles; colours and spacing are at the top of `base.css`

Package text mentions the promo ending 9 January 2027. Deals update from the backend, but this text does not: edit `src/data/packages.json` and the package headings in `src/pages/Home.jsx` and `Packages.jsx`.
