import { useEffect, useRef, useState } from 'react'
import { naira, postJson } from '../lib/format.js'
import { useOverlays, useSite } from '../lib/useSite.js'
import Icon from './Icon.jsx'
import { Button } from './ui.jsx'

const topics = [
  { label: 'All 8 promo packages', question: 'Show me all Phalz Solar Special Promo Offer packages and prices' },
  { label: '6.5kVA flyer promo (₦4.9M)', question: 'Give me a 6.5kVA 12kWh system quotation' },
  { label: 'Yearly maintenance', question: 'Show me your Yearly Solar Maintenance Packages' },
  { label: '5–25 year warranty', question: 'What warranty comes with Phalz Solar packages?' },
  { label: 'Bank transfer', question: 'How do I pay via bank transfer?' },
]

export default function ChatAssistant() {
  const { chatOpen } = useOverlays()
  const { setChatOpen, openQuote, whatsapp } = useSite()
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [escalate, setEscalate] = useState(false)
  const [phone, setPhone] = useState('')
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const openerRef = useRef(null)
  const human = whatsapp('Hello Phalz Solar Support Team, I need human engineering assistance.')
  const add = (message) => setMessages((current) => [...current, message])

  useEffect(() => { if (chatOpen) inputRef.current?.focus() }, [chatOpen])
  useEffect(() => { if (messages.length) listRef.current?.scrollTo({ top: listRef.current.scrollHeight }) }, [messages, busy])

  const close = () => { setChatOpen(false); openerRef.current?.focus() }

  const ask = async (question) => {
    if (!question || busy) return
    add({ from: 'user', text: question })
    setBusy(true)
    try {
      const data = await postJson('/api/chat', { message: question })
      add({ from: 'bot', text: String(data.reply || '').replace(/\*\*/g, ''), quotation: data.quotation?.grandTotalNgn ? data.quotation : null })
      setEscalate(Boolean(data.needsHumanEscalation))
    } catch {
      add({ from: 'bot', text: 'Please use our Load & Quote Calculator or tap WhatsApp Desk for immediate assistance.' })
    }
    setBusy(false)
  }

  const alertStaff = async (event) => {
    event.preventDefault()
    const last = messages.filter(({ from }) => from === 'user').at(-1)?.text
    try {
      await postJson('/api/support-ticket', { type: 'AI Escalated Human Request', customerName: 'Chat Visitor', phone: phone.trim(), location: 'Live AI Chat', summary: `Customer requested human follow-up. Context: ${last || 'Direct escalation'}` })
      add({ from: 'bot', text: `Our human support team has been alerted and will reach you at ${phone.trim()}.` })
      setPhone('')
      setEscalate(false)
    } catch {
      add({ from: 'bot', text: 'We could not alert the team just now. Please use the WhatsApp button to reach them directly.' })
    }
  }

  return (
    <div className="dock">
      {chatOpen && (
        <section className="chat" id="chat-panel" aria-label="Phalz Solar AI quote and support assistant" onKeyDown={(event) => { if (event.key === 'Escape') close() }}>
          <div className="chat-head">
            <div><h2>Phalz Solar Smart Assistant</h2><p>AI cost quotation and FAQ assistant</p></div>
            <button type="button" className="modal-close" onClick={close} aria-label="Close assistant">×</button>
          </div>
          <div className="chat-messages" ref={listRef} role="log">
            <p className="chat-note">Ask any FAQ or tell me what appliances you want to run—I will draft an instant downloadable quotation! Human staff are alerted only when needed.</p>
            <p className="message">Hello! Tell me what you want to power (e.g., "2 inverter ACs, 1 freezer, 10 bulbs, TV &amp; Starlink in Lagos") for an instant downloadable quotation, or tap a topic:</p>
            <div className="chat-topics">{topics.map(({ label, question }) => <button type="button" key={label} onClick={() => ask(question)}>{label}</button>)}</div>
            {messages.map(({ from, text, quotation }, index) => (
              <div key={index} className={`message ${from === 'user' ? 'is-user' : ''}`}>
                {text}
                {quotation && (
                  <div className="message-quote">
                    <p>{quotation.recommendedSystem?.headline ?? 'Solar quote'}</p><strong>{naira(quotation.grandTotalNgn)}</strong>
                    <Button onClick={() => openQuote(quotation)}>View or download quote</Button>
                  </div>
                )}
              </div>
            ))}
            {busy && <p className="message">Working on it…</p>}
          </div>
          {escalate && (
            <form className="chat-escalate" onSubmit={alertStaff}>
              <label htmlFor="chat-phone">Need a human specialist on this?</label>
              <div className="inline-form"><input id="chat-phone" type="tel" required placeholder="Your phone or WhatsApp" value={phone} onChange={(event) => setPhone(event.target.value)} /><Button type="submit">Alert staff</Button></div>
              <a className="underlined" href={human} target="_blank" rel="noopener noreferrer">Or chat on WhatsApp</a>
            </form>
          )}
          <form className="chat-form inline-form" onSubmit={(event) => { event.preventDefault(); ask(draft.trim()); setDraft('') }}>
            <label className="visually-hidden" htmlFor="chat-input">Ask a question or request a quote</label>
            <input ref={inputRef} id="chat-input" maxLength="500" required placeholder="Quote 1 AC, fridge, 8 bulbs & TV" value={draft} onChange={(event) => setDraft(event.target.value)} />
            <Button type="submit" disabled={busy}>Send</Button>
          </form>
          <div className="chat-foot"><a href="/estimator">Full calculator</a><button type="button" onClick={() => setEscalate(!escalate)}>Need human support?</button></div>
        </section>
      )}
      <div className="dock-buttons">
        <button type="button" ref={openerRef} className="dock-chat" aria-expanded={chatOpen} aria-controls="chat-panel" onClick={() => setChatOpen(!chatOpen)}><Icon name="chat" size={22} /><span>AI Quote &amp; Help</span></button>
        <a className="dock-whatsapp" href={human} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp an engineer"><Icon name="whatsapp" size={26} /></a>
      </div>
    </div>
  )
}
