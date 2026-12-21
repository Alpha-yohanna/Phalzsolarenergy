import Catalog from '../components/Catalog.jsx'
import FaqList from '../components/FaqList.jsx'
import Intro from '../components/Intro.jsx'
import { Deals, FeaturedPackages, MaintenancePlans, WarrantyStrip } from '../components/Offers.jsx'
import ServiceExplorer from '../components/ServiceExplorer.jsx'
import { CtaBand, WhyChooseUs } from '../components/sections.jsx'
import { Button, CheckList, Photo, SectionHead, TextLink } from '../components/ui.jsx'
import faqs from '../data/faqs.json'
import projects from '../data/projects.json'
import { useSite } from '../lib/useSite.js'

const facts = [['6,000+', 'Cycle Grade-A LiFePO4'], ['1–3 Phase', '230V Home to 415V C&I'], ['9 Pillars', 'Full-Spectrum Solar EPC'], ['36 States', '& FCT Project Delivery']]
const [leadProject, ...otherProjects] = projects
const solution = (project) => project.sections[1].text

function HeroPhoto({ slot, name, label, caption, alt }) {
  const setting = useSite().mediaSlots[slot]
  if (setting?.hidden) return null
  return (
    <figure>
      <Photo name={name} slot={slot} alt={alt} eager className="hero-photo" />
      <figcaption><strong>{label}</strong>{setting?.caption || caption}</figcaption>
    </figure>
  )
}

export default function Home() {
  const { openPayment } = useSite()
  return (
    <>
      <Intro />
      <section className="hero">
        <div className="hero-copy">
          <h1>Powering Homes, Industry &amp; Limitless Ambition.</h1>
          <p className="lead">From silent 24/7 residential hybrid systems and custom <strong>bifacial solar carports</strong> to heavy-duty <strong>415V multi-inverter LiFePO4 battery plants</strong>, solar boreholes, street lighting, and portable ESS—Phalz Solar Energy Limited engineers clean power built to outlast the grid.</p>
          <div className="button-row">
            <Button href="/estimator">Instant load &amp; cost quotation</Button>
            <Button href="/categories" variant="outline-light">Explore categories &amp; hardware</Button>
          </div>
          <button type="button" className="text-link hero-pay" onClick={() => openPayment()}>Bank transfer pay</button>
        </div>
        <div className="hero-photos">
          <HeroPhoto slot="hero-main" name="residential-hybrid-install" label="Verified install" caption="Executive Hybrid Inverter & LiFePO4 Storage" alt="Phalz Solar engineer beside an installed jsdsolar hybrid inverter and wheeled LiFePO4 battery bank" />
          <HeroPhoto slot="hero-top-right" name="multi-inverter-plant" label="C&I BESS plant" caption="4× Hybrid Inverters + Auto Fire Safety" alt="Multi-inverter commercial solar plant room with Debull and jsdsolar lithium banks" />
          <HeroPhoto slot="hero-bottom-right" name="solar-carport-array" label="Architectural solar" caption="Custom Bifacial Solar Carport Canopy" alt="Custom steel solar carport canopy installed by Phalz Solar" />
        </div>
      </section>
      <div className="facts"><div className="container"><dl className="warranty-strip">{facts.map(([value, label]) => <div key={value}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div></div>

      <section className="section">
        <div className="container audience">
          <article>
            <Photo name="rooftop-rails" alt="Solar mounting rails being installed on a home's roof" ratio="16 / 9" />
            <p className="kicker">For homes &amp; estates</p>
            <h2>Residential Hybrid &amp; Smart Home Power</h2>
            <p className="audience-range">320Wh – 20kVA</p>
            <p>End fuel queues and generator noise forever. Power inverter ACs, deep freezers, pumping machines, Starlink, and security lighting seamlessly.</p>
            <div className="button-row"><Button href="/estimator">Get instant home quotation</Button><Button variant="outline" href="/categories?dept=hybrid-solar-kits">Portable ESS &amp; solar fans</Button></div>
          </article>
          <article>
            <Photo name="lithium-battery-banks" alt="Lithium battery banks in a commercial power room" ratio="16 / 9" />
            <p className="kicker">For business, institutions &amp; C&amp;I</p>
            <h2>Commercial Plants, BESS, Carports &amp; Infra</h2>
            <p className="audience-range">15kVA – 150kVA+ 3-Phase</p>
            <p>Slash diesel OPEX across hospitals, hotels, offices, banks, schools, cold rooms, and estates with parallel hybrid plants, bifacial carports, and boreholes.</p>
            <div className="button-row"><Button href="/services#commercial-industrial-epc">Explore C&amp;I capabilities</Button><Button variant="outline" href="/projects">See plant room proof</Button></div>
          </article>
        </div>
      </section>

      <section className="section section-tint" id="services">
        <div className="container">
          <SectionHead title="Beyond Rooftop Panels: Complete Energy Infrastructure" action={<TextLink href="/services">All nine services</TextLink>}>
            Modeled on global and pan-African solar EPC standards, Phalz Solar delivers end-to-end renewable power, water, lighting, and security ecosystems.
          </SectionHead>
          <ServiceExplorer />
        </div>
      </section>

      <section className="section section-dark" id="projects">
        <div className="container">
          <SectionHead title="Real Installations. Real Plant Rooms. Real Engineers." action={<TextLink href="/projects">View all case studies</TextLink>}>
            Every photograph on this website comes directly from Phalz Solar Energy Limited field deployments, rooftop installations, carport structures, and stocked operations hubs.
          </SectionHead>
          <div className="case-grid">
            <article className="case-lead">
              <Photo name="power-room-engineer" alt="Phalz engineer inside the completed multi-inverter power room" ratio="4 / 3" />
              <p className="kicker">{leadProject.category}. {leadProject.spec}</p>
              <h3><a href={`/projects#${leadProject.slot}`}>{leadProject.title}</a></h3>
              <p>{solution(leadProject)}</p>
              <CheckList items={leadProject.hardware.slice(0, 3)} />
            </article>
            <ul className="case-list">
              {otherProjects.map((project) => (
                <li key={project.slot}>
                  <Photo name={project.photos.at(-1)} alt="" ratio="1 / 1" />
                  <div><p className="kicker">{project.category}</p><h3><a href={`/projects#${project.slot}`}>{project.title}</a></h3><p>{solution(project)}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Deals />

      <section className="section section-tint" id="packages">
        <div className="container">
          <SectionHead title="Official Promo Solar & Lithium Packages" action={<TextLink href="/packages">Compare all 8 promo packages</TextLink>}>
            Phalz Solar special promo offer. Ends Saturday, 9th January 2027.
          </SectionHead>
          <WarrantyStrip />
          <FeaturedPackages />
        </div>
      </section>

      <section className="section" id="maintenance">
        <div className="container">
          <SectionHead title="Yearly Solar Maintainers Packages" action={<TextLink href="/packages#yearly-maintenance">View full annual plans</TextLink>}>
            Protect your inverter, LiFePO4 battery bank, and rooftop/carport array all year round with scheduled engineer inspections, panel deep washing, BMS diagnostics, and priority fault response.
          </SectionHead>
          <MaintenancePlans />
        </div>
      </section>

      <section className="section section-tint" id="catalog">
        <div className="container">
          <SectionHead title="Browse Capabilities, Departments & Authentic Gear" action={<TextLink href="/categories">Open full categories page</TextLink>}>
            Switch departments instantly to explore turnkey solar bundles, 6,000+ cycle LiFePO4 batteries, hybrid inverters, bifacial carports, and solar appliances.
          </SectionHead>
          <Catalog />
        </div>
      </section>

      <WhyChooseUs />

      <section className="section section-tint" id="faq">
        <div className="container faq-layout">
          <div>
            <h2>Frequently Asked Questions</h2>
            <p className="lead">Instant engineer-reviewed answers on batteries, inverters, carports, payments, and maintenance.</p>
            <TextLink href="/faq">All {faqs.length} questions and support</TextLink>
          </div>
          <FaqList items={[faqs[0], faqs[2], faqs[3], faqs[5], faqs[9]]} />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
