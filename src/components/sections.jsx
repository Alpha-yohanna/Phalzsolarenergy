import { assurances, brands, standards } from '../data/site.js'
import { useSite } from '../lib/useSite.js'
import { Button, Photo } from './ui.jsx'

export function WhyChooseUs() {
  return (
    <section className="section" id="why-choose-us">
      <div className="container why-grid">
        <div className="why-intro">
          <h2>Why Discerning Clients Trust Phalz Solar</h2>
          <p className="lead">Across Nigeria, too many solar setups fail early because of undersized cabling, unverified batteries, missing DC surge protection, or guesswork load sizing. <strong>Phalz Solar Energy Limited</strong> was established to raise the bar.</p>
          <Photo name="engineering-desk" slot="about-desk" alt="Phalz engineer working through a system design at the office" ratio="4 / 3" />
        </div>
        <div>
          <h3>Non-Negotiable Phalz Engineering Standards</h3>
          <Standards />
        </div>
      </div>
      <div className="container why-notes"><Assurances /></div>
    </section>
  )
}

export const Standards = () => (
  <dl className="reason-list">{standards.map(({ title, text }) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
)

export const Assurances = () => (
  <>
    <ul className="assurance-row">{assurances.map(({ title, text }) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ul>
    <div className="brand-row"><p>Deployed &amp; supported ecosystem</p><ul>{brands.map((brand) => <li key={brand}>{brand}</li>)}</ul></div>
  </>
)

export function CtaBand() {
  const { whatsapp } = useSite()
  return (
    <section className="cta-band">
      <div className="container">
        <div>
          <h2>Calculate Your Exact Solar Cost &amp; Download Your Official Quotation</h2>
          <p>Select your appliances or chat with our AI Quote Assistant—download your itemized quotation PDF or send it straight to your WhatsApp.</p>
        </div>
        <div className="button-row">
          <Button href="/estimator">Launch quote calculator</Button>
          <Button href={whatsapp('Hello Phalz Solar Energy Limited, I would like a free solar assessment for my property.')} variant="outline-light" icon="whatsapp">Chat on WhatsApp</Button>
        </div>
      </div>
    </section>
  )
}
