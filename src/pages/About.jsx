import { WarrantyStrip } from '../components/Offers.jsx'
import { Assurances, CtaBand, Standards } from '../components/sections.jsx'
import { PageHeader, Photo } from '../components/ui.jsx'
import { site } from '../data/site.js'
import { useSite } from '../lib/useSite.js'

const cities = ['Abuja (FCT)', 'Lagos', 'Port Harcourt', 'Ibadan', 'Enugu', 'Kano', 'Kaduna', 'Asaba & Delta', 'Benin City', 'Uyo & Calabar', 'Nationwide C&I Deployment']

function Captioned({ slot, name, alt, caption, ratio }) {
  if (useSite().mediaSlots[slot]?.hidden) return null
  return <figure><Photo name={name} slot={slot} alt={alt} ratio={ratio} /><figcaption>{caption}</figcaption></figure>
}

export default function About() {
  const { company } = useSite()
  return (
    <>
      <PageHeader title="Built on disciplined electrical engineering, genuine hardware, and accountable support.">
        We help Nigerian homeowners, estates, institutions, and enterprises achieve reliable energy independence—from portable lithium stations to multi-inverter commercial power plants.
      </PageHeader>
      <section className="section">
        <div className="container about-grid">
          <Captioned slot="about-team-main" name="phalz-team" alt="Uniformed Phalz Solar Energy Limited team members" caption="Our uniformed Phalz Solar team at the operations & fulfillment hub" ratio="5 / 6" />
          <div>
            <p className="kicker">Our mission &amp; identity. RC: {site.rc}</p>
            <h2>Why Discerning Clients Trust Phalz Solar</h2>
            <p className="lead">Across Nigeria, too many solar setups fail early because of undersized cabling, unverified batteries, missing DC surge protection, or guesswork load sizing. <strong>Phalz Solar Energy Limited</strong> was established to raise the bar.</p>
            <p>Our uniformed technicians and engineers combine meticulous rooftop structural work (heavy-gauge anodized rails and custom steel bifacial carports) with disciplined power-room protection—including rotary isolators, proper breaker coordination, Grade-A LiFePO4 storage, and automatic fire-suppression safety.</p>
          </div>
        </div>
      </section>
      <section className="section section-tint">
        <div className="container standards-grid">
          <div><h2>Non-Negotiable Phalz Engineering Standards</h2><Standards /></div>
          <div className="standards-photos">
            <Captioned slot="about-desk" name="engineering-desk" alt="Executive leadership at the Phalz Solar engineering desk" caption="Engineering consultation & custom system planning" ratio="4 / 5" />
            <Captioned slot="about-roof" name="rooftop-rails" alt="Anodized aluminum solar rails installed on a roof" caption="Precision anodized aluminum rooftop rail alignment" ratio="4 / 5" />
          </div>
        </div>
      </section>
      <section className="section section-dark">
        <div className="container">
          <h2>Official Written Phalz Solar Warranty Guarantee</h2>
          <WarrantyStrip />
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <h2>Nationwide Turnkey EPC &amp; Equipment Dispatch</h2>
            <p className="lead">{company.headquarters}</p>
          </div>
          <ul className="city-list">{cities.map((city) => <li key={city}>{city}</li>)}</ul>
        </div>
        <div className="container why-notes"><Assurances /></div>
      </section>
      <CtaBand />
    </>
  )
}
