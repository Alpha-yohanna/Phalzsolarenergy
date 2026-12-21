// Fixed business details. Phone, email, hours, prices, deals and bank accounts are
// refreshed at runtime from /api/public-state (see components/SiteProvider.jsx).
export const site = {
  name: 'Phalz Solar Energy Limited',
  shortName: 'Phalz Solar Energy Ltd',
  url: 'https://phalzsolarenergyltd.com',
  rc: '9840139',
  headerRc: '9848139', // shown beside the header logo; differs from `rc`, confirm which is correct
  description: 'Phalz Solar Energy Limited (RC: 9840139) designs, supplies, installs, and maintains residential hybrid systems, 3-phase commercial & industrial solar plants, LiFePO4 battery energy storage banks, bifacial solar carports, solar boreholes, street lighting, and smart solar appliances across Nigeria.',
}

// `small` items show in the mobile menu only: on wide screens the logo and top bar cover them.
export const navigation = [
  { label: 'Home', href: '/', small: true },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Products', href: '/categories' },
  { label: 'Packages', href: '/packages' },
  { label: 'Projects', href: '/projects' },
  { label: 'Quote Calculator', href: '/estimator' },
  { label: 'FAQ', href: '/faq', small: true },
  { label: 'Contact', href: '/contact' },
]

export const warranties = [
  { term: '25-year warranty', item: 'On 650W monocrystalline solar panels' },
  { term: '5-year warranty', item: 'On Grade-A lithium batteries' },
  { term: '5-year warranty', item: 'On hybrid & commercial inverters' },
  { term: '1 year free support', item: 'Free after-sales engineering service' },
]

export const brands = ['jsdsolar®', 'Powdrive MAXWELL', 'FelicitySolar', 'Debull Energy', 'itel Energy', 'EST Solar Tech', 'Tier-1 650W Monocrystalline & Bifacial PV']

export const assurances = [
  { title: '25-Yr PV & 5-Yr Lithium/Inverter Warranty', text: '5-Yr Battery & Inverter + 25-Yr Solar Panel Warranty + 1-Yr Free Service' },
  { title: 'Engineer-Verified Load Sizing', text: 'Proper surge, 3-phase 415V & BMS protection engineering' },
  { title: 'Fire-Safe Power Rooms', text: 'DC/AC breakers, surge arrestors & auto fire-suppression balls' },
  { title: 'Nationwide Turnkey EPC & Support', text: 'Site audit, custom fabrication, commissioning & preventive O&M' },
]

export const standards = [
  { title: 'Zero Counterfeit Components', text: 'Direct ecosystem deployment across jsdsolar®, Powdrive MAXWELL, FelicitySolar, Debull, itel Energy, and Tier-1 PV modules.' },
  { title: 'Safety-First Plant Rooms', text: 'Dedicated DC/AC combiner boxes, surge arrestors (SPDs), neat PVC trunking, and automatic fire-extinguishing balls.' },
  { title: 'Transparent Quotations', text: 'Accurate load & surge calculations backed by official downloadable quotations.' },
]
