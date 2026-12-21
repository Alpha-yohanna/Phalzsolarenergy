import { site } from '../data/site.js'
import { useSite } from '../lib/useSite.js'
import Icon from './Icon.jsx'
import { Button } from './ui.jsx'

const icons = { 'sup-ai': 'chat', 'sup-whatsapp': 'whatsapp', 'sup-phone': 'phone', 'sup-callback': 'clock', 'sup-email': 'mail', 'sup-transfer': 'check' }
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Day & Night Plaza, Abuja-Keffi Road, Mararaba')}`

export function SupportChannels() {
  const { supportChannels, setChatOpen, openPayment } = useSite()
  const action = ({ actionType, actionUrl }) => {
    if (actionType === 'open-chat') return { onClick: () => setChatOpen(true) }
    if (actionType === 'open-payment') return { onClick: () => openPayment() }
    return { href: actionType === 'scroll-ticket' ? '#main-contact-form' : actionUrl }
  }
  return (
    <ul className="channel-list">
      {supportChannels.map((channel) => (
        <li key={channel.id}>
          <Icon name={icons[channel.id] ?? 'chat'} size={28} />
          <div>
            <p className="kicker">{channel.badge}</p>
            <h2>{channel.title}</h2>
            <p>{channel.subtitle}</p>
            <Button variant="outline" {...action(channel)}>{channel.actionLabel}</Button>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function ContactDetails() {
  const { company, socials, openPayment, whatsapp } = useSite()
  return (
    <div className="contact-details">
      <h2>Direct Channels &amp; Office (RC: {site.rc})</h2>
      <ul>
        <li><Icon name="phone" /><div><strong>Phone hotline</strong><a href={company.phoneHref}>{company.phoneDisplay.split(' / ')[0]}</a>{company.secondaryPhoneDisplay && <a href={company.secondaryPhoneHref}>{company.secondaryPhoneDisplay}</a>}</div></li>
        <li><Icon name="mail" /><div><strong>Email desk</strong><a href={`mailto:${company.email}`}>{company.email}</a></div></li>
        <li><Icon name="clock" /><div><strong>Hours</strong><span>{company.businessHours}</span></div></li>
        <li><Icon name="pin" /><div><strong>Coverage</strong><span>{company.headquarters}</span><a className="underlined" href={mapUrl} target="_blank" rel="noopener noreferrer">Find us on Google Maps</a></div></li>
      </ul>
      <h3>Official Corporate NGN Accounts</h3>
      <p>Verified corporate accounts across <strong>Jaiz Bank</strong>, <strong>Zenith Bank</strong>, and <strong>Moniepoint MFB</strong>. Copy account numbers or notify our accounts desk in one click.</p>
      <Button variant="outline" onClick={() => openPayment()}>View transfer account details</Button>
      <h3>Official Social Media</h3>
      <div className="social-links">{socials.map(({ id, platform, url, icon }) => <a key={id} href={icon === 'whatsapp' ? whatsapp() : url} target="_blank" rel="noopener noreferrer">{platform}</a>)}</div>
    </div>
  )
}
