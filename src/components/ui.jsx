import { photoFocus, photoUrl } from '../lib/images.js'
import { useSite } from '../lib/useSite.js'
import Icon from './Icon.jsx'

export function Button({ href, variant = 'primary', children, icon, ...rest }) {
  const className = `button button-${variant}`
  const content = <>{icon && <Icon name={icon} size={20} />}{children}</>
  if (!href) return <button type="button" className={className} {...rest}>{content}</button>
  const external = href.startsWith('https://')
  return (
    <a className={className} href={href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} {...rest}>
      {content}
    </a>
  )
}

export function TextLink({ href, children }) {
  return <a className="text-link" href={href}>{children}<Icon name="arrow" size={18} /></a>
}

// `slot` names a photo that staff can replace or hide from the admin dashboard.
export function Photo({ name, alt, slot, position, ratio, eager = false, priority = eager, className = '' }) {
  const setting = useSite().mediaSlots[slot]
  if (setting?.hidden) return null
  const replaced = setting?.imageUrl && setting.imageUrl !== setting.defaultUrl
  const fallback = photoUrl(name)
  return (
    <div className={`photo ${className}`} style={{ aspectRatio: ratio }}>
      <img
        src={replaced ? setting.imageUrl : fallback} alt={alt} width="555" height="741"
        style={{ objectPosition: replaced ? undefined : position ?? photoFocus(fallback) }}
        loading={eager ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async"
        onError={({ currentTarget }) => { if (!currentTarget.src.endsWith(fallback)) currentTarget.src = fallback }}
      />
    </div>
  )
}

// Shown only once staff have uploaded their own picture for this slot.
export function StaffPhoto({ slot, ...rest }) {
  const setting = useSite().mediaSlots[slot]
  return setting?.imageUrl && setting.imageUrl !== setting.defaultUrl ? <Photo slot={slot} name={setting.defaultUrl} {...rest} /> : null
}

export function SectionHead({ title, children, action }) {
  return (
    <div className="section-head">
      <div>
        <h2>{title}</h2>
        {children && <p className="lead">{children}</p>}
      </div>
      {action}
    </div>
  )
}

export function PageHeader({ title, children, extra }) {
  return (
    <section className="page-header">
      <div className="container">
        <h1>{title}</h1>
        <p className="lead">{children}</p>
        {extra}
      </div>
    </section>
  )
}

export function CheckList({ items }) {
  return <ul className="check-list">{items.map((item) => <li key={item}><Icon name="check" size={18} /><span>{item}</span></li>)}</ul>
}
