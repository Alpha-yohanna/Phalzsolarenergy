import { startTransition, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { banks } from '../data/banks.js'
import snapshot from '../data/snapshot.json'
import { naira, postJson } from '../lib/format.js'
import { OverlayContext, SiteContext } from '../lib/useSite.js'

const initial = { ...snapshot, publicPricing: null, mediaSlots: {} }
const active = (list) => (list ?? []).filter((item) => item.active !== false)

export default function SiteProvider({ children }) {
  const [live, setLive] = useState(initial)
  const [quote, setQuote] = useState(null)
  const [payment, setPayment] = useState(null)
  const [chatOpen, setChatOpen] = useState(false)
  const logged = useRef(new Set())

  useEffect(() => {
    fetch('/api/public-state')
      .then((response) => (response.ok ? response.json() : null))
      .then((state) => { if (state?.ok) startTransition(() => setLive({ ...initial, ...state })) })
      .catch(() => {}) // The built-in snapshot stays on screen.
  }, [])

  // Same staff-dashboard record the original site makes when a quotation is generated.
  const logQuote = useCallback((item) => {
    if (!item?.quoteRef || logged.current.has(item.quoteRef)) return
    logged.current.add(item.quoteRef)
    postJson('/api/support-ticket', {
      quoteRef: item.quoteRef, type: `Quotation Generated (${item.quoteRef})`, customerName: item.customerName || 'Website Visitor',
      phone: item.customerPhone || 'Pending', location: item.customerLocation || 'Nigeria',
      summary: `${item.recommendedSystem?.headline ?? 'Solar Quote'} — Total: ${naira(item.grandTotalNgn)}`, quoteTotalNgn: item.grandTotalNgn,
    }).catch(() => {})
  }, [])

  const value = useMemo(() => {
    const company = live.companyProfile
    const number = String(company.whatsappNumber).replace(/\D+/g, '')
    return {
      company,
      deals: active(live.deals),
      maintenance: active(live.maintenancePackages),
      banks,
      socials: live.socialLinks.filter((item) => item.enabled !== false && item.url),
      supportChannels: live.supportChannels,
      pricing: live.publicPricing,
      mediaSlots: live.mediaSlots ?? {},
      whatsapp: (message) => `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`,
      logQuote,
      setChatOpen,
      openQuote: (item) => { logQuote(item); setQuote(item) },
      closeQuote: () => setQuote(null),
      openPayment: (details = {}) => { setQuote(null); setPayment(details) },
      closePayment: () => setPayment(null),
    }
  }, [live, logQuote])
  const overlays = useMemo(() => ({ quote, payment, chatOpen }), [quote, payment, chatOpen])

  return <SiteContext value={value}><OverlayContext value={overlays}>{children}</OverlayContext></SiteContext>
}
