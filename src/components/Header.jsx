import { useEffect, useRef, useState } from 'react'
import departments from '../data/departments.json'
import { navigation, site } from '../data/site.js'
import { useSite } from '../lib/useSite.js'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'
import { Button } from './ui.jsx'

function SearchForm({ id }) {
  return (
    <form action="/categories" method="get" role="search" className="search-form">
      <label className="visually-hidden" htmlFor={`${id}-dept`}>Select department</label>
      <select id={`${id}-dept`} name="dept">
        <option value="all">All departments</option>
        {departments.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select>
      <label className="visually-hidden" htmlFor={`${id}-q`}>Search solar solutions or brands</label>
      <input id={`${id}-q`} type="search" name="q" placeholder="Search 5kVA, LiFePO4, carport, jsdsolar" />
      <Button type="submit">Search</Button>
    </form>
  )
}

export default function Header({ path }) {
  const { deals, openPayment, whatsapp, company } = useSite()
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState(false)
  const toggleRef = useRef(null)
  const searchRef = useRef(null)

  useEffect(() => {
    if (!open && !search) return
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      ;(open ? toggleRef : searchRef).current?.focus()
      setOpen(false)
      setSearch(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, search])

  useEffect(() => {
    if (!open) return
    // Close if the viewport grows past the mobile breakpoint, so scroll is never left locked.
    const desktop = window.matchMedia('(min-width: 1160px)')
    const onDesktop = () => setOpen(false)
    document.body.classList.add('menu-open')
    desktop.addEventListener('change', onDesktop)
    return () => {
      document.body.classList.remove('menu-open')
      desktop.removeEventListener('change', onDesktop)
    }
  }, [open])

  return (
    <>
      <div className="utility-bar">
        <div className="container">
          <p>Nationwide EPC &amp; Express Hardware Supply<span>100% Authentic Tier-1 PV &amp; LiFePO4 Storage</span></p>
          <ul>
            {deals.length > 0 && <li className="utility-deals"><a href="/#deals-section">{deals.length} hot deal{deals.length > 1 ? 's' : ''}</a></li>}
            <li><button type="button" onClick={() => openPayment()}>Bank transfer details</button></li>
            <li className="utility-wide"><a href={whatsapp('Hello Phalz Solar Energy Limited, I would like a free solar consultation / quotation.')} target="_blank" rel="noopener noreferrer">WhatsApp desk</a></li>
            <li className="utility-wide"><a href="/faq">FAQ</a></li>
            <li className="utility-wide">NGN (₦)</li>
          </ul>
        </div>
      </div>
      <header className={`site-header ${open ? 'is-open' : ''}`}>
        <div className="container header-inner">
          <div className="header-brand">
            <Logo />
            <p className="rc-badge"><abbr title="Company registration number">RC:</abbr> {site.headerRc}</p>
          </div>
          <div className="header-actions">
            <button ref={searchRef} type="button" className="icon-button" aria-expanded={search} aria-controls="site-search" onClick={() => { setSearch(!search); setOpen(false) }}>
              <span className="visually-hidden">Search products</span><Icon name="search" size={22} />
            </button>
            <button ref={toggleRef} type="button" className="icon-button menu-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => { setOpen(!open); setSearch(false) }}>
              <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
              <span className="menu-bars" aria-hidden="true"><i /><i /></span>
            </button>
          </div>
          <nav id="site-nav" className="site-nav" aria-label="Main">
            <ul>
              {navigation.map(({ label, href, small }) => <li key={href} className={small ? 'nav-small' : undefined}><a href={href} aria-current={href === path ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</a></li>)}
            </ul>
            <Button href="/contact#main-contact-form" variant="gold">Get a quote</Button>
            <div className="nav-extra">
              <Button href="/estimator" variant="outline">Instant load &amp; cost quotation</Button>
              <Button variant="outline" onClick={() => { setOpen(false); openPayment() }}>View bank transfer account</Button>
              <p>Call <a href={company.phoneHref}>{company.phoneDisplay}</a></p>
            </div>
          </nav>
        </div>
        {search && <div className="search-panel" id="site-search"><div className="container"><SearchForm id="header-search" /></div></div>}
      </header>
    </>
  )
}
