import { useState } from 'react'
import services from '../data/services.json'
import { site } from '../data/site.js'
import { postJson } from '../lib/format.js'
import { useSite } from '../lib/useSite.js'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'
import { Button } from './ui.jsx'

const solutions = [
  ['/categories', 'All Categories & Hardware Hub'],
  ['/packages', 'Turnkey Solar Packages'],
  ['/#deals-section', 'Black Friday & Promo Deals'],
  ['/packages#yearly-maintenance', 'Yearly Maintenance Packages'],
  ['/estimator', 'Load & Cost Quotation Calculator'],
]
const company = [
  ['/about', 'About Phalz Solar & Team'],
  ['/#why-choose-us', 'Why Choose Us'],
  ['/projects', 'Verified Installations Gallery'],
  ['/faq', 'Technical & Battery FAQs'],
  ['/contact', 'Multi-Channel Customer Support'],
]

function Newsletter() {
  const [status, setStatus] = useState(null)
  const submit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const { name, email } = Object.fromEntries(new FormData(form))
    setStatus({ text: 'Subscribing you to Phalz Solar deals & updates…' })
    try {
      const data = await postJson('/api/newsletter', { email: email.trim(), name: name.trim() })
      const failed = data.ok === false
      setStatus({ failed, text: data.message || (failed ? 'We could not subscribe that address.' : 'Subscribed! You will receive our newest deals and solar updates.') })
      if (!failed) form.reset()
    } catch {
      setStatus({ failed: true, text: 'We could not subscribe you just now. Please try again shortly.' })
    }
  }
  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <h2 id="newsletter-title">Get Black Friday Deals, Lithium Price Drops &amp; Updates</h2>
      <p>Sign up with your email so we stay in touch with our newest solar bundles and promo offers.</p>
      <form onSubmit={submit}>
        <div className="newsletter-fields">
          <label className="visually-hidden" htmlFor="newsletter-name">First name (optional)</label>
          <input id="newsletter-name" name="name" autoComplete="given-name" placeholder="First name (optional)" />
          <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
          <input id="newsletter-email" name="email" type="email" required autoComplete="email" placeholder="Email address" />
          <Button type="submit" variant="outline-light">Subscribe</Button>
        </div>
        <p role="status" className={status?.failed ? 'is-failed' : ''}>{status?.text}</p>
      </form>
    </section>
  )
}

function LinkColumn({ id, title, links, children }) {
  return (
    <nav aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul>{links.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}{children}</ul>
    </nav>
  )
}

function replayIntro() {
  if (window.location.pathname !== '/') return
  window.location.hash = 'intro'
  window.location.reload()
}

export default function Footer() {
  const { company: details, socials, openPayment, whatsapp } = useSite()
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-lead">
          <div>
            <Logo />
            <p>{site.description}</p>
          </div>
          <Newsletter />
        </div>
        <div className="footer-grid">
          <LinkColumn id="footer-services" title="Services" links={services.map(({ slug, title }) => [`/services#${slug}`, title])} />
          <LinkColumn id="footer-solutions" title="Solutions & Hub" links={solutions}>
            <li><button type="button" className="footer-link" onClick={() => openPayment()}>Bank Transfer</button></li>
          </LinkColumn>
          <LinkColumn id="footer-company" title="Support & Proof" links={company} />
          <div className="footer-contact">
            <h2>Engineering Desk</h2>
            <dl>
              <div><dt>Address</dt><dd>{details.headquarters}</dd></div>
              <div><dt>Hours</dt><dd>{details.businessHours}</dd></div>
              <div><dt>Direct line</dt><dd><a href={details.phoneHref}>{details.phoneDisplay}</a></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${details.email}`}>{details.email}</a></dd></div>
              <div><dt>WhatsApp</dt><dd><a href={whatsapp('Hello Phalz Solar Energy Limited, I want to discuss a solar installation / equipment quote.')} target="_blank" rel="noopener noreferrer">WhatsApp Support</a></dd></div>
            </dl>
          </div>
        </div>
        <div className="footer-legal">
          <p>© 2026 {site.name} (RC: {site.rc}). All rights reserved.</p>
          <div>
            <a href="/privacy">Privacy, Terms &amp; NDPC Notice</a>
            <a href="/#intro" onClick={replayIntro}>Replay logo intro</a>
          </div>
          <ul className="social-icons">
            {socials.map(({ id, platform, url, icon }) => (
              <li key={id}><a href={icon === 'whatsapp' ? whatsapp() : url} target="_blank" rel="noopener noreferrer" aria-label={platform}><Icon name={icon} size={20} /></a></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
