import { useState } from 'react'
import FaqList from '../components/FaqList.jsx'
import { CtaBand } from '../components/sections.jsx'
import { Button, PageHeader } from '../components/ui.jsx'
import faqs from '../data/faqs.json'
import { useSite } from '../lib/useSite.js'

const topics = ['All', ...new Set(faqs.map(({ topic }) => topic))]

export default function Faq() {
  const { setChatOpen, openPayment, whatsapp } = useSite()
  const [topic, setTopic] = useState('All')
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const shown = faqs.filter((item) => (topic === 'All' || item.topic === topic) && `${item.question} ${item.answer}`.toLowerCase().includes(term))
  return (
    <>
      <PageHeader title="Frequently Asked Questions & Support Route">
        Instant engineer-reviewed answers on batteries, inverters, carports, payments, and maintenance.
      </PageHeader>
      <section className="section">
        <div className="container faq-layout">
          <div className="faq-side">
            <div className="field"><label htmlFor="faq-search">Search questions</label><input id="faq-search" type="search" placeholder="Battery, warranty, roof" value={query} onChange={(event) => setQuery(event.target.value)} /></div>
            <div className="filter-row" role="group" aria-label="Filter by topic">{topics.map((name) => <button type="button" key={name} aria-pressed={topic === name} onClick={() => setTopic(name)}>{name}</button>)}</div>
          </div>
          <div>
            <p className="faq-count" role="status">{shown.length} question{shown.length === 1 ? '' : 's'}</p>
            <FaqList items={shown} />
            {shown.length === 0 && <div className="no-results"><p>No question matches that search.</p><Button variant="outline" onClick={() => { setQuery(''); setTopic('All') }}>Show all questions</Button></div>}
          </div>
        </div>
      </section>
      <section className="section section-tint">
        <div className="container split">
          <div><h2>Need Instant Cost or Human Service?</h2><p className="lead">Use our AI Assistant for instant pricing &amp; FAQs, or escalate directly to our engineering &amp; maintenance team.</p></div>
          <div className="button-row">
            <Button icon="chat" onClick={() => setChatOpen(true)}>Ask AI quote assistant</Button>
            <Button variant="outline" icon="whatsapp" href={whatsapp('Hello Phalz Solar Support Desk, I need technical assistance / maintenance support.')}>WhatsApp support desk</Button>
            <Button variant="outline" onClick={() => openPayment()}>Bank transfer details</Button>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
