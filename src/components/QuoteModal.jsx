import { useState } from 'react'
import { naira, whatsappNumber } from '../lib/format.js'
import { quotationDocument, quotationText } from '../lib/quotation.js'
import { useOverlays, useSite } from '../lib/useSite.js'
import Modal from './Modal.jsx'
import { Button } from './ui.jsx'

export function SendToSelf({ quote, id }) {
  const { banks, logQuote } = useSite()
  const [phone, setPhone] = useState(quote.customerPhone || '')
  const [error, setError] = useState(false)
  const send = (event) => {
    event.preventDefault()
    const number = whatsappNumber(phone)
    setError(number.length < 10)
    if (number.length < 10) return
    logQuote({ ...quote, customerPhone: phone })
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(quotationText(quote, banks, true))}`, '_blank', 'noopener')
  }
  return (
    <form className={`send-self field ${error ? 'has-error' : ''}`} onSubmit={send} noValidate>
      <label htmlFor={id}>Send this official quotation to your own WhatsApp</label>
      <div className="inline-form">
        <input id={id} type="tel" autoComplete="tel" placeholder="0803 123 4567" value={phone} aria-invalid={error || undefined} aria-describedby={error ? `${id}-error` : undefined} onChange={(event) => { setPhone(event.target.value); setError(false) }} />
        <Button type="submit" variant="outline">Send to my WhatsApp</Button>
      </div>
      {error && <p className="field-error" id={`${id}-error`}>Enter your 10 or 11-digit WhatsApp number.</p>}
    </form>
  )
}

export function QuoteTable({ quote }) {
  return (
    <table className="quote-table">
      <thead><tr><th scope="col">Item and engineering scope</th><th scope="col">Qty</th><th scope="col">Unit price</th><th scope="col">Total</th></tr></thead>
      <tbody>
        {quote.lineItems.map((item, index) => (
          <tr key={`${item.code}-${index}`}>
            <td><strong>{item.description}</strong>{item.spec && <small>{item.spec}</small>}</td>
            <td data-label="Qty">{item.qty}</td><td data-label="Unit price">{naira(item.unitPriceNgn)}</td><td data-label="Total">{naira(item.lineTotalNgn)}</td>
          </tr>
        ))}
      </tbody>
      <tfoot><tr><th scope="row" colSpan="3">Complete turnkey investment</th><td>{naira(quote.grandTotalNgn)}</td></tr></tfoot>
    </table>
  )
}

export default function QuoteModal() {
  const { quote } = useOverlays()
  const { closeQuote, openPayment, banks, company, whatsapp } = useSite()
  if (!quote) return null
  const html = () => quotationDocument(quote, banks, company)
  const download = () => {
    const url = URL.createObjectURL(new Blob([html()], { type: 'text/html;charset=utf-8' }))
    const link = Object.assign(document.createElement('a'), { href: url, download: `${quote.quoteRef}.html` })
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 2000)
  }
  const print = () => {
    const page = window.open('', '_blank')
    if (!page) return download()
    page.document.write(html())
    page.document.close()
    setTimeout(() => { page.focus(); page.print() }, 350)
  }
  return (
    <Modal title="Your Phalz Solar quotation" onClose={closeQuote} wide>
      <div className="quote-summary">
        <div><p>{quote.quoteRef}. Valid until {quote.validUntilDisplay}</p><h3>{quote.recommendedSystem?.headline}</h3></div>
        <strong>{naira(quote.grandTotalNgn)}</strong>
      </div>
      <QuoteTable quote={quote} />
      {quote.engineeringNote && <p className="small-print">{quote.engineeringNote}</p>}
      <SendToSelf quote={quote} id="modal-self-whatsapp" />
      <div className="button-row">
        <Button onClick={download}>Download quotation</Button>
        <Button variant="outline" onClick={print}>Print or save as PDF</Button>
        <Button variant="outline" onClick={() => openPayment({ title: quote.recommendedSystem?.headline, amountNgn: quote.grandTotalNgn, quoteRef: quote.quoteRef })}>Pay via bank transfer</Button>
        <Button variant="outline" icon="whatsapp" href={whatsapp(quotationText(quote, banks, false))}>Send to Phalz</Button>
      </div>
    </Modal>
  )
}
