import { useState } from 'react'
import { Deals, MaintenancePlans, PackageDetail, PackageRow, WarrantyStrip } from '../components/Offers.jsx'
import { CtaBand } from '../components/sections.jsx'
import { PageHeader, SectionHead, TextLink } from '../components/ui.jsx'
import packages from '../data/packages.json'

const segments = [
  ['All', 'All System Tiers (9)'], ['Residential', 'Residential & Duplex (6kVA–10kVA)'], ['Architectural', 'Estate & Carport (15kVA)'],
  ['Commercial', 'Commercial & Industrial (30kVA–125kVA)'], ['Portable', 'Portable ESS'],
]

export default function Packages() {
  const [segment, setSegment] = useState('All')
  const shown = packages.filter((item) => segment === 'All' || item.segment.includes(segment))
  return (
    <>
      <PageHeader title="Official Turnkey Solar & Lithium Promo Packages" extra={<WarrantyStrip />}>
        Transparent turnkey pricing across Residential, Duplex, Estate, Commercial High VAC, and 125kVA Industrial PCS plants—complete with 650W monocrystalline panels, Grade-A lithium storage, electric cables, accessories, installation, and written 5-to-25-year warranties. Offer ends Saturday, 9th January, 2027.
      </PageHeader>
      <section className="section" id="compare">
        <div className="container">
          <SectionHead title="Phalz Solar Special Promo Offer — Quick Comparison Sheet">Official price &amp; appliance schedule</SectionHead>
          <table className="package-table">
            <thead><tr><th scope="col">System capacity</th><th scope="col">System accessories included</th><th scope="col">Supported appliances</th><th scope="col">Promo price &amp; quote</th></tr></thead>
            <tbody>{packages.filter((item) => item.accessories).map((item) => <PackageRow key={item.id} item={item} />)}</tbody>
          </table>
        </div>
      </section>
      <Deals />
      <section className="section">
        <div className="container">
          <div className="filter-row" role="group" aria-label="Filter packages">{segments.map(([key, label]) => <button type="button" key={key} aria-pressed={segment === key} onClick={() => setSegment(key)}>{label}</button>)}</div>
          <TextLink href="#yearly-maintenance">Yearly Maintenance Plans</TextLink>
          <p className="visually-hidden" role="status">{shown.length} packages shown</p>
          {shown.map((item) => <PackageDetail key={item.id} item={item} />)}
        </div>
      </section>
      <section className="section section-tint" id="yearly-maintenance">
        <div className="container">
          <SectionHead title="Yearly Solar Maintainers Packages">
            Protect your inverter, LiFePO4 battery bank, and rooftop/carport array all year round with scheduled engineer inspections, panel deep washing, BMS diagnostics, and priority fault response.
          </SectionHead>
          <MaintenancePlans />
        </div>
      </section>
      <CtaBand />
    </>
  )
}
