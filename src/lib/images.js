// The backend refers to photos by their original paths. Three of those files are damaged
// at source (marked *), so they fall back to the closest intact photo.
const photos = {
  '/images/projects/jsdsolar-hybrid-install.webp': 'residential-hybrid-install',
  '/images/projects/commercial-power-room-engineer.webp': 'power-room-engineer',
  '/images/projects/multi-inverter-bess-plant.webp': 'multi-inverter-plant',
  '/images/projects/lithium-battery-array-closeup.webp': 'lithium-battery-banks',
  '/images/projects/solar-carport-topside-array.webp': 'solar-carport-array',
  '/images/projects/bifacial-carport-underside.webp': 'solar-carport-array', // *
  '/images/projects/rooftop-panel-clamping.webp': 'rooftop-rails', // *
  '/images/projects/rooftop-rail-engineering.webp': 'rooftop-rails', // * intact upper part only
  '/images/team/phalz-team-itel-ess.webp': 'phalz-team',
  '/images/team/executive-engineering-desk.webp': 'engineering-desk',
  '/images/products/itel-power-tank-showcase.webp': 'portable-power-showcase',
  '/images/products/solar-appliances-warehouse.webp': 'solar-appliances-stock',
}

export function photoUrl(source) {
  if (photos[source]) return `/images/${photos[source]}.webp`
  return source.startsWith('/') || source.startsWith('http') ? source : `/images/${source}.webp`
}

// Keeps faces and equipment in frame when a photo is cropped.
const focus = {
  'residential-hybrid-install': '50% 4%', 'power-room-engineer': '50% 40%', 'phalz-team': '50% 30%', 'solar-appliances-stock': '50% 8%',
  'engineering-desk': '50% 45%', 'solar-carport-array': '50% 30%', 'multi-inverter-plant': '50% 40%', 'rooftop-rails': '50% 40%',
}
export const photoFocus = (url) => focus[url.replace(/^.*\/|\.webp$/g, '')]
