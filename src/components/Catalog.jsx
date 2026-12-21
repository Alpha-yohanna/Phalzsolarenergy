import { useEffect, useRef, useState } from 'react'
import departments from '../data/departments.json'
import products from '../data/products.json'
import { naira, productQuote, revealOnSmall } from '../lib/format.js'
import { useSite } from '../lib/useSite.js'
import Modal from './Modal.jsx'
import { Button, CheckList, Photo } from './ui.jsx'

const departmentPhotos = {
  'hybrid-solar-kits': 'multi-inverter-plant',
  'lifepo4-batteries': 'lithium-battery-banks',
  'smart-inverters': 'power-room-engineer',
  'solar-panels-carports': 'solar-carport-array',
  'infrastructure-appliances': 'solar-appliances-stock',
}

const searchText = (item) => [item.name, item.brand, item.specSummary, ...item.highlights].join(' ').toLowerCase()

function usePrice() {
  const { pricing } = useSite()
  return (item) => {
    const price = pricing?.showPublicCatalogPrices === false ? null : pricing?.catalogPrices?.[item.id]
    if (!price?.sellingPriceNgn) return null
    return { amount: Number(price.sellingPriceNgn), label: [price.prefix, naira(price.sellingPriceNgn), price.suffix].filter(Boolean).join(' ') }
  }
}

function ProductModal({ item, onClose }) {
  const { openPayment, openQuote, whatsapp } = useSite()
  const price = usePrice()(item)
  return (
    <Modal title={item.name} onClose={onClose} wide>
      <div className="product-modal">
        <Photo name={item.image} slot={item.id} alt={item.name} ratio="4 / 5" position="50% 30%" />
        <div>
          <p className="kicker">{item.brand}</p>
          <p className="price">{price?.label ?? item.availability}</p>
          {price && <p>{item.availability}</p>}
          <p className="price-spec">{item.specSummary}</p>
          <CheckList items={item.highlights} />
          <p className="small-print"><strong>Warranty &amp; Support:</strong> {item.warrantyNote}</p>
          <div className="button-row">
            {price && <Button onClick={() => { onClose(); openQuote(productQuote(item, price.amount)) }}>Instant unit quote</Button>}
            <Button href="/estimator" variant={price ? 'outline' : 'primary'}>Size full system</Button>
            <Button variant="outline" onClick={() => { onClose(); openPayment() }}>Bank transfer info</Button>
            <Button variant="outline" icon="whatsapp" href={whatsapp(`Hello Phalz Solar, I would like specs and quotation details for: ${item.name}`)}>Enquire on WhatsApp</Button>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default function Catalog() {
  const [department, setDepartment] = useState(departments[0].id)
  const [subcategory, setSubcategory] = useState(null)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const mainRef = useRef(null)
  const priceOf = usePrice()
  const { whatsapp } = useSite()

  useEffect(() => {
    // Links and the header search pass ?dept= and ?q=. Read after hydration to match the prerendered page.
    const params = new URLSearchParams(window.location.search)
    const dept = params.get('dept')
    const text = params.get('q')
    // oxlint-disable-next-line react/set-state-in-effect
    if (text) setQuery(text)
    if (dept === 'all' || departments.some(({ id }) => id === dept)) setDepartment(dept)
    else if (text) setDepartment('all')
  }, [])

  const current = departments.find(({ id }) => id === department)
  const term = query.trim().toLowerCase()
  const shown = products.filter((item) => (term || department === 'all' || item.categoryId === department)
    && (!subcategory || item.subcategoryId === subcategory) && (!term || searchText(item).includes(term)))
  const choose = (id) => { setDepartment(id); setSubcategory(null); setQuery(''); revealOnSmall(mainRef.current) }
  const subTitle = departments.flatMap((item) => item.subcategories).find(({ id }) => id === subcategory)?.title

  return (
    <div className="catalog">
      <div className="catalog-side">
        <div className="field">
          <label htmlFor="catalog-filter">Filter hardware &amp; packages</label>
          <input id="catalog-filter" type="search" value={query} placeholder="Brand, kVA or product" onChange={(event) => { setQuery(event.target.value); setSubcategory(null) }} />
        </div>
        <div className="department-list" role="group" aria-label="Select department">
          {departments.map(({ id, name, badge }) => <button type="button" key={id} aria-pressed={department === id && !term} onClick={() => choose(id)}>{name}<span>{badge}</span></button>)}
          <button type="button" aria-pressed={department === 'all' && !term} onClick={() => choose('all')}>View Complete Catalog<span>{products.length} ITEMS</span></button>
        </div>
        <div className="catalog-quote">
          <p>Calculate surge, battery autonomy &amp; exact Naira total—then download your official quotation!</p>
          <Button href="/estimator">Open quote calculator</Button>
        </div>
      </div>

      <div className="catalog-main" ref={mainRef}>
        {current && !term && (
          <div className="department-intro">
            <Photo name={departmentPhotos[current.id]} slot={`cat-${current.id}`} alt="" ratio="4 / 3" position="50% 15%" />
            <div>
              <h2>{current.title}</h2>
              <p>{current.summary}</p>
              <div className="button-row"><Button href="/estimator">Calculate cost &amp; quote</Button><Button href="/packages" variant="outline">Compare packages</Button></div>
            </div>
            <ul className="subcategory-list" aria-label={current.heading}>
              {current.subcategories.map(({ id, title, spec }) => (
                <li key={id}><button type="button" aria-pressed={subcategory === id} onClick={() => setSubcategory(subcategory === id ? null : id)}><strong>{title}</strong><span>{spec}</span></button></li>
              ))}
            </ul>
          </div>
        )}
        <div className="results-head">
          <div>
            <h3>Verified Hardware &amp; Turnkey Solutions</h3>
            <p role="status">{shown.length} verified solution{shown.length === 1 ? '' : 's'} shown. Select any item to inspect technical highlights or request a quotation.</p>
          </div>
          {(department === 'all' || subcategory || term) && <button type="button" className="text-link" onClick={() => choose(term || subcategory ? 'all' : departments[0].id)}>{term || subcategory ? 'Show all items' : 'Back to departments'}</button>}
        </div>
        {shown.length === 0 && (
          <div className="no-results">
            <p>{subTitle ? `${subTitle} are quoted to order, so there is no single listed product.` : 'No listed products match your search.'} Tell us what you need and we will quote for it.</p>
            <div className="button-row">
              <Button href="/estimator">Draft custom quote</Button>
              <Button variant="outline" icon="whatsapp" href={whatsapp(`Hello Phalz Solar, I would like a quotation for: ${subTitle || query}`)}>Ask on WhatsApp</Button>
            </div>
          </div>
        )}
        <ul className="product-list">
          {shown.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => setSelected(item)}>
                <Photo name={item.image} slot={item.id} alt="" ratio="1 / 1" position="50% 25%" />
                <span className="product-text">
                  <span className="kicker">{item.brand}</span>
                  <strong>{item.name}</strong>
                  <span>{item.specSummary}</span>
                  <span className="product-price">{priceOf(item)?.label ?? item.availability}</span>
                  <span className="product-more">Specs and quote</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {selected && <ProductModal item={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
