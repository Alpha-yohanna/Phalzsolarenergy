export const naira = (value) => `₦${String(Math.round(Number(value || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`

export function whatsappNumber(raw) {
  const digits = String(raw || '').replace(/\D+/g, '')
  if (digits.startsWith('0') && digits.length === 11) return `234${digits.slice(1)}`
  if (digits.length === 10) return `234${digits}`
  return digits
}

// On small screens a choice can change content further down, so bring it into view.
export function revealOnSmall(element) {
  if (element && window.matchMedia('(max-width: 1023px)').matches) requestAnimationFrame(() => element.scrollIntoView({ block: 'start' }))
}

const displayDate = (date) => date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })

export async function postJson(url, body) {
  const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  if (!response.ok) throw new Error(`${url} responded with ${response.status}`)
  return response.json().catch(() => ({}))
}

function buildQuote({ prefix, validDays, client, headline, lineItems, total, note }) {
  const now = new Date()
  const [random] = crypto.getRandomValues(new Uint32Array(1))
  return {
    quoteRef: `${prefix}-${1000 + (random % 9000)}`,
    createdDateDisplay: displayDate(now),
    validUntilDisplay: displayDate(new Date(now.getTime() + validDays * 86400000)),
    customerName: client,
    customerLocation: 'Nigeria',
    recommendedSystem: { headline },
    lineItems,
    grandTotalNgn: total,
    engineeringNote: note,
  }
}

export const dealQuote = (deal) => {
  const price = Number(deal.customPriceNgn)
  return buildQuote({
    prefix: 'QTN-DEAL', validDays: 7, client: 'Valued Promo Client', headline: deal.title, total: price,
    lineItems: [{ code: 'PROMO', description: deal.title, spec: deal.description, qty: 1, unitPriceNgn: price, lineTotalNgn: price }],
    note: 'Promotional offer valid while allocated promo stock lasts.',
  })
}

export const productQuote = (item, price) => buildQuote({
  prefix: 'QTN-HW', validDays: 14, client: 'Valued Hardware Client', headline: item.name, total: price,
  lineItems: [{ code: 'OEM-HW', description: item.name, spec: item.specSummary, qty: 1, unitPriceNgn: price, lineTotalNgn: price }],
  note: 'Hardware supply quotation. For complete turnkey installation including panels, storage & protection switchgear, use our 4-Step Load Calculator.',
})

export const maintenanceQuote = (plan) => {
  const price = Number(plan.annualPriceNgn || 0)
  return buildQuote({
    prefix: 'QTN-MAINT', validDays: 14, client: 'Valued Maintenance Client', headline: `${plan.title} (${plan.billingLabel || '/ year'})`, total: price,
    lineItems: [{
      code: 'MAINT-YR', description: `${plan.title} — ${plan.tierLabel || 'Annual Solar & LiFePO4 Care'}`,
      spec: [plan.visitsPerYear, (plan.features ?? []).join('; ')].filter(Boolean).join(' • '), qty: 1, unitPriceNgn: price, lineTotalNgn: price,
    }],
    note: 'Covers 12 months of scheduled Phalz Solar preventive O&M visits, PV module deep cleaning, BMS diagnostics, and priority fault response.',
  })
}

export const packageQuote = (name, estimate) => buildQuote({
  prefix: 'QTN-PKG', validDays: 14, client: 'Valued Phalz Solar Client', headline: name + (estimate.headline ? ` (${estimate.headline})` : ''),
  total: estimate.sellingTotalNgn, lineItems: estimate.lineItems,
  note: estimate.warrantyNote || 'Standard turnkey package quotation. Backed by 5-Year Lithium Battery Warranty, 25-Year Solar Panel Warranty, 5-Year Inverter Warranty & 1-Year Free After-Sales Service Support.',
})
