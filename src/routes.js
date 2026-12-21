// Each page is its own chunk, so a visitor only downloads the page they open.
const pages = import.meta.glob('./pages/*.jsx')
export const loadPage = async (route) => ({ ...route, Page: (await pages[`./pages/${route.page}.jsx`]()).default })

export const routes = [
  { path: '/', page: 'Home', title: 'Phalz Solar Energy Ltd | Solar Installation and Battery Storage in Nigeria', description: 'Phalz Solar Energy Limited designs, installs and maintains solar and lithium battery systems for homes, businesses and estates across Nigeria. Request a quote.' },
  { path: '/about', page: 'About', title: 'About Us | Phalz Solar Energy Ltd', description: 'Meet Phalz Solar Energy Limited, a Nigerian solar engineering company built on accurate sizing, genuine hardware and accountable support.' },
  { path: '/services', page: 'Services', title: 'Solar Services | Phalz Solar Energy Ltd', description: 'Residential and commercial solar, lithium storage, solar carports, boreholes, street lighting, CCTV power, portable power and maintenance across Nigeria.' },
  { path: '/categories', page: 'Categories', title: 'Solar Products and Hardware | Phalz Solar Energy Ltd', description: 'Browse solar kits, LiFePO4 batteries, hybrid inverters, solar panels, carports, street lights, borehole kits and solar appliances from Phalz Solar.' },
  { path: '/estimator', page: 'Estimator', title: 'Solar Load and Quote Calculator | Phalz Solar Energy Ltd', description: 'Work out your daily load and surge, size a solar and battery system for your part of Nigeria, and download an itemised Phalz Solar quotation.' },
  { path: '/projects', page: 'Projects', title: 'Solar Projects | Phalz Solar Energy Ltd', description: 'See Phalz Solar installations: multi-inverter power rooms, steel solar carports, rooftop arrays and hybrid home systems.' },
  { path: '/packages', page: 'Packages', title: 'Solar Packages and Prices in Nigeria | Phalz Solar Energy Ltd', description: 'Compare complete solar packages from 6kVA to 125kVA with lithium batteries, 650W panels and installation, plus annual maintenance plans.' },
  { path: '/faq', page: 'Faq', title: 'Solar FAQs | Phalz Solar Energy Ltd', description: 'Answers on solar system sizing, LiFePO4 batteries, rainy-season performance, safety protection, warranties and maintenance.' },
  { path: '/contact', page: 'Contact', title: 'Contact Us and Request a Quote | Phalz Solar Energy Ltd', description: 'Call, WhatsApp, email or visit Phalz Solar Energy Limited in Mararaba, or request a solar quote online.' },
  { path: '/privacy', page: 'Privacy', title: 'Privacy and Terms | Phalz Solar Energy Ltd', description: 'How Phalz Solar Energy Limited collects and uses the details you share when you request a quote or contact us.' },
]

export const notFound = { path: '/404', page: 'NotFound', title: 'Page not found | Phalz Solar Energy Ltd', description: 'This page could not be found.' }

export const matchRoute = (pathname) => {
  const path = pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/'
  return routes.find((route) => route.path === path) ?? notFound
}
