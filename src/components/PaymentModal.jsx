import { useState } from 'react'
import { naira, postJson } from '../lib/format.js'
import { useSite } from '../lib/useSite.js'
import Modal from './Modal.jsx'
import { Button } from './ui.jsx'

function PaymentPanel({ payment, onClose }) {
  const { banks, whatsapp } = useSite()
  const [copied, setCopied] = useState(null)
  const [status, setStatus] = useState(null)
  const { amountNgn, title, quoteRef } = payment
  const receipt = whatsapp(`Hello Phalz Solar Accounts Desk, I have completed a bank transfer${amountNgn ? ` of ${naira(amountNgn)} for ${quoteRef || title}` : ''}. Here is my payment confirmation:`)

  const copy = async (number) => {
    try {
      await navigator.clipboard.writeText(number)
      setCopied(number)
      setTimeout(() => setCopied(null), 1800)
    } catch { setCopied(null) }
  }
  const submit = async (event) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    setStatus('sending')
    try {
      await postJson('/api/support-ticket', {
        type: 'Bank Transfer Payment Alert', customerName: data.name.trim(), phone: data.phone.trim(), location: 'Payment Notification',
        summary: `Client reported bank transfer of ${data.amount.trim()}${data.reference.trim() ? ` (Ref: ${data.reference.trim()})` : ''}`,
        quoteTotalNgn: Number(data.amount.replace(/\D+/g, '')) || 0,
      })
      setStatus('sent')
    } catch { setStatus('failed') }
  }

  return (
    <Modal title="Pay by bank transfer" onClose={onClose}>
      {amountNgn > 0 && <p className="pay-banner">Paying for <strong>{title}</strong><br />Amount: <strong>{naira(amountNgn)}</strong></p>}
      {banks.length === 0 && <p>Please contact our <a className="underlined" href={whatsapp('Hello Phalz Solar, please confirm your corporate transfer details.')} target="_blank" rel="noopener noreferrer">WhatsApp Engineering Desk</a> to confirm active corporate transfer details.</p>}
      {banks.length > 0 && (
        <ul className="bank-list">
          {banks.map(({ id, bankName, accountName, accountNumber, accountType }) => (
            <li key={id}>
              <div><strong>{bankName}</strong><span className="account-number">{accountNumber}</span><span>{accountName}. {accountType}</span></div>
              <Button variant="outline" onClick={() => copy(accountNumber)} aria-label={`Copy ${bankName} account number`}>{copied === accountNumber ? 'Copied' : 'Copy number'}</Button>
            </li>
          ))}
        </ul>
      )}
      {banks[0]?.instructions && <p className="small-print">{banks[0].instructions}</p>}
      <form className="proof-form" onSubmit={submit}>
        <h3>Already transferred? Notify our team</h3>
        <div className="field-grid">
          <div className="field"><label htmlFor="proof-name">Sender or client full name</label><input id="proof-name" name="name" autoComplete="name" required /></div>
          <div className="field"><label htmlFor="proof-phone">Phone or WhatsApp number</label><input id="proof-phone" name="phone" type="tel" autoComplete="tel" required /></div>
          <div className="field"><label htmlFor="proof-amount">Amount transferred (₦)</label><input id="proof-amount" name="amount" required defaultValue={amountNgn ? naira(amountNgn) : ''} /></div>
          <div className="field"><label htmlFor="proof-reference">Quotation ref or session ID <span>(optional)</span></label><input id="proof-reference" name="reference" defaultValue={amountNgn ? quoteRef || title : ''} /></div>
        </div>
        <div className="button-row">
          <Button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Submit payment alert'}</Button>
          <Button variant="outline" icon="whatsapp" href={receipt}>Send receipt on WhatsApp</Button>
        </div>
        <div role="status">
          {status === 'sent' && <p className="form-status is-success">Payment alert logged with our support team. You can also send your bank receipt on WhatsApp.</p>}
          {status === 'failed' && <p className="form-status is-error">Your alert could not be sent. Please send your receipt on WhatsApp so our team can confirm it.</p>}
        </div>
      </form>
    </Modal>
  )
}

export default function PaymentModal() {
  const { payment, closePayment } = useSite()
  return payment && <PaymentPanel payment={payment} onClose={closePayment} />
}
