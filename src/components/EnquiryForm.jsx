import { useEffect, useRef, useState } from 'react'
import { postJson } from '../lib/format.js'
import { useSite } from '../lib/useSite.js'
import { Button } from './ui.jsx'

const categories = ['New Solar Quotation / Site Audit', 'Yearly Solar Maintenance Package (Annual O&M)', 'Technical Support / Maintenance', 'Bank Transfer Payment Confirmation', 'Commercial / 3-Phase EPC Project', 'Bulk / Wholesale Hardware Order']
const channels = ['WhatsApp', 'Phone Call', 'Email', 'SMS']
const empty = { name: '', phone: '', email: '', city: '', category: categories[0], subject: 'Solar Support & Assessment', channel: channels[0], message: '', consent: false, marketing: false }

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Enter your full name.'
  const digits = values.phone.replace(/\D/g, '')
  if (!/^[+\d\s()-]+$/.test(values.phone.trim()) || digits.length < 10 || digits.length > 15) errors.phone = 'Enter a valid phone number, for example 0803 123 4567.'
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address, or leave this blank.'
  if (!values.email.trim() && (values.marketing || values.channel === 'Email')) errors.email = 'Enter your email address so we can use it to reach you.'
  if (values.city.trim().length < 2) errors.city = 'Enter your city and state.'
  if (!values.consent) errors.consent = 'Please agree so that we can respond to your request.'
  return errors
}

function Field({ id, label, hint, error, children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}{hint && <span> ({hint})</span>}</label>
      {children}
      {error && <p className="field-error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}

export default function EnquiryForm() {
  const { whatsapp } = useSite()
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const formRef = useRef(null)

  useEffect(() => {
    // Service pages link here with ?interest=. Read after hydration to match the prerendered page.
    const interest = new URLSearchParams(window.location.search).get('interest')
    // oxlint-disable-next-line react/set-state-in-effect
    if (interest) setValues((current) => ({ ...current, subject: interest }))
  }, [])

  const bind = (name) => ({
    id: `enquiry-${name}`, name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `enquiry-${name}-error` : undefined,
    onChange: ({ target }) => {
      setValues({ ...values, [name]: target.type === 'checkbox' ? target.checked : target.value })
      if (errors[name]) setErrors({ ...errors, [name]: undefined })
    },
    ...(typeof empty[name] === 'boolean' ? { checked: values[name] } : { value: values[name] }),
  })

  const whatsappHref = whatsapp([
    'Hello Phalz Solar Support, I am reaching out:',
    values.name.trim() && `• Name: ${values.name.trim()}`,
    values.city.trim() && `• Location: ${values.city.trim()}`,
    `• Category: ${values.category}`,
    values.subject.trim() && `• Subject: ${values.subject.trim()}`,
    values.message.trim() && `• Details: ${values.message.trim()}`,
  ].filter(Boolean).join('\n'))

  const onSubmit = async (event) => {
    event.preventDefault()
    if (status?.type === 'sending') return
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      setStatus(null)
      formRef.current.elements[first].focus()
      return
    }
    setStatus({ type: 'sending' })
    const email = values.email.trim()
    const fullName = values.name.trim()
    try {
      const data = await postJson('/api/lead', {
        sourcePage: '/contact', fullName, phone: values.phone.trim(), email, cityState: values.city.trim(), customerType: values.category, serviceInterest: values.subject.trim(),
        preferredChannel: values.channel, notes: values.message.trim(), enquiryConsent: values.consent, marketingOptIn: values.marketing,
      })
      if (values.marketing) postJson('/api/newsletter', { email, name: fullName }).catch(() => {})
      setValues(empty)
      setStatus({ type: 'sent', text: data.message })
    } catch {
      setStatus({ type: 'failed' })
    }
  }

  return (
    <form className="enquiry-form" id="main-contact-form" ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="enquiry-title">
      <div>
        <h2 id="enquiry-title">Open a Support Ticket or Request Site Audit</h2>
        <p>Submitted tickets route straight to our on-duty staff dashboard for fast follow-up.</p>
      </div>
      <div className="field-grid">
        <Field id="enquiry-name" label="Full name" error={errors.name}><input type="text" autoComplete="name" required {...bind('name')} /></Field>
        <Field id="enquiry-phone" label="Phone or WhatsApp number" error={errors.phone}><input type="tel" autoComplete="tel" required {...bind('phone')} /></Field>
        <Field id="enquiry-email" label="Email address" hint="optional" error={errors.email}><input type="email" autoComplete="email" {...bind('email')} /></Field>
        <Field id="enquiry-city" label="City and state" error={errors.city}><input type="text" autoComplete="address-level2" required {...bind('city')} /></Field>
        <Field id="enquiry-category" label="Support category"><select {...bind('category')}>{categories.map((item) => <option key={item}>{item}</option>)}</select></Field>
        <Field id="enquiry-channel" label="Preferred callback or reply option"><select {...bind('channel')}>{channels.map((item) => <option key={item}>{item}</option>)}</select></Field>
      </div>
      <Field id="enquiry-subject" label="Subject or package reference"><input type="text" {...bind('subject')} /></Field>
      <Field id="enquiry-message" label="Message or request details" hint="optional"><textarea rows="4" placeholder="Describe how our team can help you" {...bind('message')} /></Field>
      <div className={`field consent ${errors.consent ? 'has-error' : ''}`}>
        <label htmlFor="enquiry-consent"><input type="checkbox" required {...bind('consent')} /><span>I consent for Phalz Solar Energy Limited to process these details to respond to my request. See our <a href="/privacy">privacy notice</a>.</span></label>
        {errors.consent && <p className="field-error" id="enquiry-consent-error">{errors.consent}</p>}
      </div>
      <div className="field consent"><label htmlFor="enquiry-marketing"><input type="checkbox" {...bind('marketing')} /><span>Optional: Subscribe my email to newest deals &amp; solar updates.</span></label></div>
      <div className="button-row">
        <Button type="submit" disabled={status?.type === 'sending'}>{status?.type === 'sending' ? 'Sending…' : 'Submit support ticket'}</Button>
        <Button href={whatsappHref} variant="outline" icon="whatsapp">Continue on WhatsApp</Button>
      </div>
      <div role="status">
        {status?.type === 'sent' && <p className="form-status is-success">{status.text || 'Thank you. Your ticket has been received and our team will contact you.'}</p>}
        {status?.type === 'failed' && <p className="form-status is-error">Your ticket could not be sent. Your details are still here: try again, or <a href={whatsappHref} target="_blank" rel="noopener noreferrer">continue on WhatsApp</a>.</p>}
      </div>
    </form>
  )
}
