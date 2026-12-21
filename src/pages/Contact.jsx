import { ContactDetails, SupportChannels } from '../components/ContactPanel.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { PageHeader } from '../components/ui.jsx'

export default function Contact() {
  return (
    <>
      <PageHeader title="Multi-Channel Customer Support & Engineering Desk">
        Choose the support channel that fits you best—from 24/7 AI quotation drafting and bank transfer confirmation to direct WhatsApp, voice hotline, and tracked staff tickets.
      </PageHeader>
      <section className="section"><div className="container"><SupportChannels /></div></section>
      <section className="section section-tint"><div className="container contact-grid"><EnquiryForm /><ContactDetails /></div></section>
    </>
  )
}
