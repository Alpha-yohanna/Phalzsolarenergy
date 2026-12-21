import packages from '../data/packages.json'
import { warranties } from '../data/site.js'
import { dealQuote, maintenanceQuote, naira, packageQuote } from '../lib/format.js'
import { useSite } from '../lib/useSite.js'
import { Button, CheckList, Photo, SectionHead } from './ui.jsx'

export function Deals() {
  const { deals, openQuote, openPayment } = useSite()
  if (!deals.length) return null
  return (
    <section className="section" id="deals-section">
      <div className="container">
        <SectionHead title="Limited-Time Clean Power Offers & Promo Bundles" action={<Button variant="outline" onClick={() => openPayment()}>Pay via bank transfer</Button>}>
          Black Friday &amp; special solar deals
        </SectionHead>
        <div className="deal-list">
          {deals.map((deal) => {
            const saving = deal.originalPriceNgn > deal.customPriceNgn ? Math.round((1 - deal.customPriceNgn / deal.originalPriceNgn) * 100) : 0
            return (
              <article key={deal.id}>
                {deal.image && <Photo name={deal.image} alt="" ratio="16 / 10" position="50% 25%" />}
                <p className="deal-badge">{deal.badge || 'Special deal'}{saving > 0 && <span>Save {saving}%</span>}</p>
                <h3>{deal.title}</h3>
                <p className="deal-text">{deal.description}</p>
                <p className="price">{naira(deal.customPriceNgn)} {deal.originalPriceNgn > 0 && <s>{naira(deal.originalPriceNgn)}</s>}</p>
                <div className="button-row">
                  <Button onClick={() => openQuote(dealQuote(deal))}>{deal.ctaText || 'Claim Deal & Quote'}</Button>
                  <Button variant="outline" onClick={() => openPayment({ title: deal.title, amountNgn: Number(deal.customPriceNgn), quoteRef: deal.id.toUpperCase() })}>Pay transfer</Button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function usePackage(item) {
  const { pricing, openQuote, openPayment, whatsapp } = useSite()
  const estimate = pricing?.showPublicCatalogPrices === false ? null : pricing?.packageEstimates?.[item.id]
  const live = pricing?.packageEstimates?.[item.id]
  const total = estimate?.sellingTotalNgn || item.price
  const label = estimate ? `${estimate.isOfficialPromo ? 'Promo Offer' : 'Est. Turnkey'}: ${naira(estimate.sellingTotalNgn)}` : item.fallback
  return {
    label,
    amount: total ? naira(total) : item.fallback,
    quote: () => { if (live?.lineItems) openQuote(packageQuote(item.name, live)); else window.location.href = '/estimator' },
    pay: () => openPayment(total ? { title: item.name, amountNgn: total, quoteRef: item.id.toUpperCase() } : {}),
    chat: whatsapp(`Hello Phalz Solar, I would like to order / get a quotation for: ${item.name} (${label})`),
  }
}

export function PackageRow({ item }) {
  const { amount, quote, pay } = usePackage(item)
  return (
    <tr>
      <th scope="row"><a href={`#${item.id}`}>{item.name}</a><span>{item.capacity}</span></th>
      <td data-label="Included">{item.accessories}</td>
      <td data-label="Supports">{item.appliances}</td>
      <td className="amount"><strong>{amount}</strong><div className="button-row"><Button onClick={quote} aria-label={`Quote for ${item.name}`}>Quote</Button><Button variant="outline" onClick={pay} aria-label={`Pay for ${item.name}`}>Pay</Button></div></td>
    </tr>
  )
}

export function PackageDetail({ item }) {
  const { label, quote, pay, chat } = usePackage(item)
  return (
    <article className="package-detail" id={item.id}>
      <div className="package-lead">
        <p className="kicker">{item.segment}</p>
        <h2>{item.name}</h2>
        <p className="price">{label}</p>
        <p><strong>Ideal for:</strong> {item.idealFor}</p>
        <p className="warranty-line">Warranty: 5-Yr Battery • 25-Yr Panels • 5-Yr Inverter • 1-Yr Free Service</p>
        <div className="button-row">
          <Button onClick={quote}>Instant package quote</Button>
          <Button variant="outline" onClick={pay}>Pay via bank transfer</Button>
          <Button variant="outline" href="/estimator">Customize loads</Button>
          <Button variant="outline" icon="whatsapp" href={chat}>Discuss on WhatsApp</Button>
        </div>
      </div>
      <div className="package-body">
        <p className="capacity">{item.capacity}</p>
        <dl className="spec-list">{item.specs.map(({ label: name, value }) => <div key={name}><dt>{name.charAt(0) + name.slice(1).toLowerCase().replace(' pv ', ' PV ')}</dt><dd>{value}</dd></div>)}</dl>
        <div className="package-lists">
          <div><h3>Supported Appliances</h3><CheckList items={item.supports} /></div>
          <div><h3>System Accessories &amp; Scope</h3><CheckList items={item.scope} /></div>
        </div>
        {item.excludes && <p className="small-print"><strong>Site exclusions:</strong> {item.excludes}</p>}
      </div>
    </article>
  )
}

function FeaturedPackage({ item }) {
  const { label, quote, pay } = usePackage(item)
  return (
    <article>
      <p className="kicker">{item.segment}</p>
      <h3>{item.name}</h3>
      <p className="price">{label}</p>
      <p>{item.idealFor}</p>
      <dl className="spec-list">{item.specs.map(({ label: name, value }, index) => <div key={name}><dt>{['Inverter', 'Storage', 'Solar PV'][index]}</dt><dd>{value}</dd></div>)}</dl>
      <div className="button-row"><Button onClick={quote}>Instant quote</Button><Button variant="outline" onClick={pay}>Pay</Button></div>
    </article>
  )
}

export const FeaturedPackages = () => (
  <div className="featured-packages">
    {['pkg-6kva-5kwh', 'pkg-6_5kva-12kwh', 'pkg-10kva-15kwh', 'pkg-30kva-highvac'].map((id) => <FeaturedPackage key={id} item={packages.find((item) => item.id === id)} />)}
  </div>
)

export const WarrantyStrip = () => (
  <dl className="warranty-strip">{warranties.map(({ term, item }) => <div key={item}><dt>{item}</dt><dd>{term}</dd></div>)}</dl>
)

export function MaintenancePlans() {
  const { maintenance, openQuote, openPayment, whatsapp } = useSite()
  return (
    <div className="plan-columns">
      {maintenance.map((plan) => {
        const billing = plan.billingLabel || '/ year'
        return (
          <article key={plan.id}>
            <p className="kicker">{plan.badge}</p>
            <h3>{plan.title}</h3>
            <p>{plan.tierLabel}</p>
            <p className="price">{naira(plan.annualPriceNgn)} <small>{billing}</small></p>
            <p className="price-spec">{plan.visitsPerYear}</p>
            <p>{plan.idealFor}</p>
            <CheckList items={plan.features ?? []} />
            <div className="button-row">
              <Button onClick={() => openQuote(maintenanceQuote(plan))}>{plan.ctaText || 'Get Yearly Quote'}</Button>
              <Button variant="outline" onClick={() => openPayment({ title: `${plan.title} (${billing})`, amountNgn: Number(plan.annualPriceNgn || 0), quoteRef: `MAINT-${plan.id.toUpperCase()}` })}>Pay plan</Button>
              <Button variant="outline" icon="whatsapp" aria-label={`Ask about ${plan.title} on WhatsApp`} href={whatsapp(`Hello Phalz Solar Engineering Desk, I would like to subscribe / enquire about the ${plan.title} (${naira(plan.annualPriceNgn)} ${billing}).`)}>WhatsApp</Button>
            </div>
          </article>
        )
      })}
    </div>
  )
}
