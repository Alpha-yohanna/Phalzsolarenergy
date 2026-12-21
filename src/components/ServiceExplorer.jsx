import { useRef, useState } from 'react'
import services from '../data/services.json'
import { revealOnSmall } from '../lib/format.js'
import { serviceMedia } from '../lib/services.js'
import Icon from './Icon.jsx'
import { Button, CheckList, Photo, StaffPhoto, TextLink } from './ui.jsx'

export default function ServiceExplorer() {
  const [active, setActive] = useState(0)
  const tabs = useRef([])
  const panels = useRef(null)
  const onKeyDown = (event) => {
    const last = services.length - 1
    const next = { ArrowDown: active === last ? 0 : active + 1, ArrowRight: active === last ? 0 : active + 1, ArrowUp: active === 0 ? last : active - 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    tabs.current[next].focus()
  }
  return (
    <div className="explorer">
      <div className="explorer-tabs" role="tablist" aria-label="Services" onKeyDown={onKeyDown}>
        {services.map(({ slug, title }, index) => (
          <button key={slug} type="button" role="tab" id={`tab-${slug}`} aria-controls={`panel-${slug}`} aria-selected={index === active} tabIndex={index === active ? 0 : -1} ref={(node) => { tabs.current[index] = node }} onClick={() => { setActive(index); revealOnSmall(panels.current) }}>
            <Icon name={serviceMedia[slug].icon} />{title}
          </button>
        ))}
      </div>
      <div ref={panels}>
      {services.map(({ slug, segment, title, summary, points }, index) => {
        const { photo, alt } = serviceMedia[slug]
        return (
          <div key={slug} role="tabpanel" id={`panel-${slug}`} aria-labelledby={`tab-${slug}`} hidden={index !== active} className={`explorer-panel ${photo ? 'has-photo' : ''}`}>
            {photo ? <Photo name={photo} slot={`srv-${slug}`} alt={alt} /> : <StaffPhoto slot={`srv-${slug}`} alt={title} />}
            <div>
              <p className="kicker">{segment}</p>
              <h3>{title}</h3>
              <p>{summary}</p>
              <CheckList items={points} />
              <div className="button-row"><Button href="/estimator">Calculate cost &amp; quote</Button><TextLink href={`/services#${slug}`}>Explore scope &amp; specs</TextLink></div>
            </div>
          </div>
        )
      })}
      </div>
    </div>
  )
}
