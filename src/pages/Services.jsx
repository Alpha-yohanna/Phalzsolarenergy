import Icon from '../components/Icon.jsx'
import { CtaBand } from '../components/sections.jsx'
import { Button, CheckList, PageHeader, Photo, StaffPhoto } from '../components/ui.jsx'
import services from '../data/services.json'
import { serviceMedia } from '../lib/services.js'

function ServiceBody({ service: { segment, title, summary, points, scope } }) {
  return (
    <div>
      <p className="kicker">{segment}</p>
      <h2>{title}</h2>
      <p className="lead">{summary}</p>
      <CheckList items={points} />
      <ul className="scope" aria-label="What we handle">{scope.map((item) => <li key={item}>{item}</li>)}</ul>
      <div className="button-row">
        <Button href="/estimator" aria-label={`Calculate cost and quote for ${title}`}>Calculate cost &amp; quote</Button>
        <Button href={`/contact?interest=${encodeURIComponent(title)}#main-contact-form`} variant="outline" aria-label={`Request a site assessment for ${title}`}>Request site assessment</Button>
      </div>
    </div>
  )
}

const row = (service) => {
  const { photo, alt } = serviceMedia[service.slug]
  return (
    <section key={service.slug} id={service.slug} className="service-row">
      <Photo name={photo} slot={`srv-${service.slug}`} alt={alt} ratio="1 / 1" />
      <ServiceBody service={service} />
    </section>
  )
}

export default function Services() {
  return (
    <>
      <PageHeader title="Nine Specialized Solar Pillars. One Accountable Engineering Partner.">
        Whether you are powering a single family home, retrofitting aging batteries to LiFePO4, fabricating a steel bifacial solar carport, or commissioning a 3-phase commercial power plant—Phalz Solar executes from audit to after-sales.
      </PageHeader>
      <nav className="jump-nav" aria-label="Services on this page">
        <div className="container"><ul>{services.map(({ slug, title }) => <li key={slug}><a href={`#${slug}`}>{title}</a></li>)}</ul></div>
      </nav>
      <div className="container service-rows">{services.slice(0, 4).map(row)}</div>
      <div className="section section-tint">
        <div className="container infrastructure">
          {services.slice(4, 7).map((service) => (
            <section key={service.slug} id={service.slug}>
              <Icon name={serviceMedia[service.slug].icon} size={40} />
              <StaffPhoto slot={`srv-${service.slug}`} alt={service.title} ratio="4 / 3" />
              <ServiceBody service={service} />
            </section>
          ))}
        </div>
      </div>
      <div className="container service-rows">{services.slice(7).map(row)}</div>
      <CtaBand />
    </>
  )
}
