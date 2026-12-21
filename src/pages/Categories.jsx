import Catalog from '../components/Catalog.jsx'
import { Deals } from '../components/Offers.jsx'
import { CtaBand } from '../components/sections.jsx'
import { PageHeader } from '../components/ui.jsx'

export default function Categories() {
  return (
    <>
      <PageHeader title="All Solar Departments, Categories & Hardware Hub">
        Browse authentic Tier-1 solar modules, LiFePO4 battery storage systems, hybrid inverters, custom carports, and infrastructure gear.
      </PageHeader>
      <section className="section"><div className="container"><Catalog /></div></section>
      <Deals />
      <CtaBand />
    </>
  )
}
