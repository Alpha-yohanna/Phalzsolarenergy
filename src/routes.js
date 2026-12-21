import About from './pages/About.jsx'
import Categories from './pages/Categories.jsx'
import Contact from './pages/Contact.jsx'
import Estimator from './pages/Estimator.jsx'
import Faq from './pages/Faq.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Packages from './pages/Packages.jsx'
import Privacy from './pages/Privacy.jsx'
import Projects from './pages/Projects.jsx'
import Services from './pages/Services.jsx'

export const routes = [
  { path: '/', Page: Home, title: 'Phalz Solar Energy Ltd | Solar Installation and Battery Storage in Nigeria', description: 'Phalz Solar Energy Limited designs, installs and maintains solar and lithium battery systems for homes, businesses and estates across Nigeria. Request a quote.' },
  { path: '/about', Page: About, title: 'About Us | Phalz Solar Energy Ltd', description: 'Meet Phalz Solar Energy Limited, a Nigerian solar engineering company built on accurate sizing, genuine hardware and accountable support.' },
  { path: '/services', Page: Services, title: 'Solar Services | Phalz Solar Energy Ltd', description: 'Residential and commercial solar, lithium storage, solar carports, boreholes, street lighting, CCTV power, portable power and maintenance across Nigeria.' },
  { path: '/categories', Page: Categories, title: 'Solar Products and Hardware | Phalz Solar Energy Ltd', description: 'Browse solar kits, LiFePO4 batteries, hybrid inverters, solar panels, carports, street lights, borehole kits and solar appliances from Phalz Solar.' },
  { path: '/estimator', Page: Estimator, title: 'Solar Load and Quote Calculator | Phalz Solar Energy Ltd', description: 'Work out your daily load and surge, size a solar and battery system for your part of Nigeria, and download an itemised Phalz Solar quotation.' },
  { path: '/projects', Page: Projects, title: 'Solar Projects | Phalz Solar Energy Ltd', description: 'See Phalz Solar installations: multi-inverter power rooms, steel solar carports, rooftop arrays and hybrid home systems.' },
  { path: '/packages', Page: Packages, title: 'Solar Packages and Prices in Nigeria | Phalz Solar Energy Ltd', description: 'Compare complete solar packages from 6kVA to 125kVA with lithium batteries, 650W panels and installation, plus annual maintenance plans.' },
  { path: '/faq', Page: Faq, title: 'Solar FAQs | Phalz Solar Energy Ltd', description: 'Answers on solar system sizing, LiFePO4 batteries, rainy-season performance, safety protection, warranties and maintenance.' },
  { path: '/contact', Page: Contact, title: 'Contact Us and Request a Quote | Phalz Solar Energy Ltd', description: 'Call, WhatsApp, email or visit Phalz Solar Energy Limited in Mararaba, or request a solar quote online.' },
  { path: '/privacy', Page: Privacy, title: 'Privacy and Terms | Phalz Solar Energy Ltd', description: 'How Phalz Solar Energy Limited collects and uses the details you share when you request a quote or contact us.' },
]

export const notFound = { path: '/404', Page: NotFound, title: 'Page not found | Phalz Solar Energy Ltd', description: 'This page could not be found.' }

export const matchRoute = (pathname) => {
  const path = pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/'
  return routes.find((route) => route.path === path) ?? notFound
}
