import { PageHeader } from '../components/ui.jsx'
import { site } from '../data/site.js'
import { useSite } from '../lib/useSite.js'

export default function Privacy() {
  const { company } = useSite()
  return (
    <>
      <PageHeader title="Privacy Notice & Website Terms">Entity: {site.name}. Last reviewed: November 2026</PageHeader>
      <section className="section">
        <div className="container prose">
          <h2>1. Information We Collect</h2>
          <p>When you generate a quotation in our 4-Step Engineering Load &amp; Quotation Calculator, submit a support ticket, notify a bank transfer, or subscribe to email deal updates, we collect only the details necessary to serve you.</p>
          <h2>2. Separate Newsletter &amp; Marketing Opt-In (NDPC Alignment)</h2>
          <p>Newsletter email updates for deals and promotions are strictly opt-in, separate from quotation/support consent, and can be unsubscribed at any time by contacting <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
          <h2>3. Quotations &amp; Bank Transfer Verification</h2>
          <p>All bank transfers must be made strictly to corporate accounts bearing <strong>PHALZ SOLAR ENERGY</strong> or <strong>PHALZ SOLAR ENERGY LIMITED</strong> (Jaiz Bank, Zenith Bank, or Moniepoint MFB) as displayed on official quotations and our verified payment window.</p>
        </div>
      </section>
    </>
  )
}
