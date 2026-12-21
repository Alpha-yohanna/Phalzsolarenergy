import { useState } from 'react'
import { naira, postJson } from '../lib/format.js'
import { useOverlays, useSite } from '../lib/useSite.js'
import Modal from './Modal.jsx'
import { Button } from './ui.jsx'

function PaymentPanel({ payment, onClose }) {
  const { banks, whatsapp } = useSite()
  const [copied, setCopied] = useState(null)
  const [status, setStatus] = useState(null)
  const { amountNgn, title, quoteRef } = payment
  const receipt = whatsapp(`Hello Phalz Solar Accounts Desk, I have completed a bank transfer${amountNgn ? ` of ${naira(amountNgn)} for ${quoteRef || title}` : ''}. Here is my payment confirmation:`)

  const copy = async (number) => {
    let ok = true
    try { await navigator.clipboard.writeText(number) } catch { ok = false }
    setCopied({ number, ok })
    if (ok) setTimeout(() => setCopied((current) => (current?.number === number ? null : current)), 2500)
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
    <Modal title="Pay by bank transfer" onClose={onClose} wide>
      {amountNgn > 0 && (
        <div className="pay-banner">
          <p>Paying for <strong>{title}</strong></p>
          <p className="pay-amount">{naira(amountNgn)}</p>
          {quoteRef && <p>Reference: <strong>{quoteRef}</strong></p>}
        </div>
      )}
      <p className="pay-intro">Transfer to any one of these company accounts.</p>
      <ul className="bank-list">
        {banks.map(({ id, bankName, accountName, accountNumber, accountType }) => {
          const result = copied?.number === accountNumber ? copied : null
          return (
            <li key={id}>
              <h3>{bankName}</h3>
              <p className="account-number">{accountNumber}</p>
              <p className="account-name"><strong>{accountName}</strong>{accountType}</p>
              <Button variant={result?.ok ? 'primary' : 'outline'} icon={result?.ok ? 'check' : 'copy'} onClick={() => copy(accountNumber)} aria-label={`Copy ${bankName} account number`}>{result?.ok ? 'Copied' : 'Copy account number'}</Button>
              {result && !result.ok && <p className="copy-failed">Press and hold the number above to copy it.</p>}
            </li>
          )
        })}
      </ul>
      <p className="visually-hidden" role="status">{copied?.ok && `Account number ${copied.number} copied`}</p>
      <p className="small-print">{banks[0].instructions}</p>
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
  const { payment } = useOverlays()
  const { closePayment } = useSite()
  return payment && <PaymentPanel payment={payment} onClose={closePayment} />
}
