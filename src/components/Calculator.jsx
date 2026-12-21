import { useRef, useState } from 'react'
import appliances from '../data/appliances.json'
import { naira, postJson } from '../lib/format.js'
import { calculateLoad, customLoad, readRow, toNumber } from '../lib/load.js'
import { useSite } from '../lib/useSite.js'
import { QuoteTable, SendToSelf } from './QuoteModal.jsx'
import { Button } from './ui.jsx'

const steps = ['Site & Solar Zone', 'Appliance & Surge Loads', 'Autonomy & Client Info', 'Official Cost Quotation']
const same = (list) => list.map((item) => [item, item])
const regions = same([
  'Abuja & North-Central (FCT, Niger, Kwara, Plateau, Benue, Kogi, Nasarawa)',
  'Lagos & South-West (Lagos, Ogun, Oyo, Osun, Ondo, Ekiti)',
  'Port Harcourt & South-South (Rivers, Delta, Edo, Akwa Ibom, Cross River, Bayelsa)',
  'Enugu & South-East (Enugu, Anambra, Imo, Abia, Ebonyi)',
  'Kano & Northern Belt (Kano, Kaduna, Katsina, Sokoto, Bauchi, Borno, Gombe)',
])
const mountings = [['roof', 'Anodized Aluminum Rooftop Rail Array (650W Tier-1 Mono)'], ['carport', 'Custom Steel Bifacial Solar Carport Canopy (620W Bifacial +10% Yield)']]
const properties = same(['Home / Duplex Residence', 'Commercial Office / Retail SME', 'Hospital / Clinic / Pharmacy', 'Hotel / School / Institution', 'Industrial / Estate 3-Phase'])
const seasons = [['standard', 'Standard Year-Round Hybrid Sizing'], ['monsoon', 'Heavy July–Sept Rainy-Season PV Buffer (+18% Solar Oversize)']]
const autonomies = [['1.0', 'Standard Overnight Backup (8–12 Hours)'], ['1.35', 'Extended Autonomy (+35% LiFePO4 Reserve)'], ['1.75', 'High Off-Grid Autonomy (+75% LiFePO4 Reserve)']]

function Choice({ id, label, options, value, onChange }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
      </select>
    </div>
  )
}

function ApplianceRow({ row, onChange, onRemove }) {
  const { dailyWh } = readRow(row)
  const step = (delta) => onChange({ qty: Math.max(0, Math.floor(toNumber(row.qty)) + delta) })
  return (
    <li className={`appliance ${dailyWh > 0 ? 'is-active' : ''}`}>
      <div className="appliance-name">
        <strong>{row.name}</strong><span>{row.note}</span>
        {onRemove && <button type="button" onClick={onRemove}>Remove<span className="visually-hidden"> {row.name}</span></button>}
      </div>
      <div className="appliance-qty">
        <span className="cell-label" aria-hidden="true">Quantity</span>
        <div className="stepper">
          <button type="button" aria-label={`Decrease ${row.name}`} onClick={() => step(-1)}>−</button>
          <input type="number" inputMode="numeric" min="0" max="500" aria-label={`${row.name} quantity`} value={row.qty} onChange={(event) => onChange({ qty: event.target.value })} />
          <button type="button" aria-label={`Increase ${row.name}`} onClick={() => step(1)}>+</button>
        </div>
      </div>
      <label><span className="cell-label">Watts</span><input type="number" inputMode="decimal" min="1" max="150000" aria-label={`${row.name} watts`} value={row.watts} onChange={(event) => onChange({ watts: event.target.value })} /></label>
      <label><span className="cell-label">Hours a day</span><input type="number" inputMode="decimal" min="0.5" max="24" step="0.5" aria-label={`${row.name} hours a day`} value={row.hours} onChange={(event) => onChange({ hours: event.target.value })} /></label>
      <p className="appliance-total"><span className="cell-label">Net daily</span>{dailyWh.toLocaleString('en-US')} Wh</p>
    </li>
  )
}

function CustomLoad({ onAdd }) {
  const [draft, setDraft] = useState({ name: '', qty: '1', watts: '', hours: '5' })
  const [error, setError] = useState(false)
  const wattsRef = useRef(null)
  const input = (key, label, props) => (
    <div className="field">
      <label htmlFor={`custom-${key}`}>{label}</label>
      <input id={`custom-${key}`} value={draft[key]} onChange={(event) => { setDraft({ ...draft, [key]: event.target.value }); setError(false) }} {...props} />
    </div>
  )
  const add = (event) => {
    event.preventDefault()
    const watts = toNumber(draft.watts)
    if (watts <= 0) {
      setError(true)
      wattsRef.current.focus()
      return
    }
    onAdd({
      ...customLoad, name: draft.name.trim() || 'Custom Load', note: 'Custom equipment (1.8× surge allowance)', watts,
      qty: Math.max(1, Math.floor(toNumber(draft.qty || 1))), hours: Math.min(24, Math.max(0.5, toNumber(draft.hours || 5))),
    })
    setDraft({ ...draft, name: '', watts: '' })
  }
  return (
    <form className="custom-load" onSubmit={add} noValidate>
      <h3>Add Custom Residential, Medical, Cold-Room, or Industrial Load</h3>
      <div className="custom-fields">
        {input('name', 'Equipment name', { placeholder: 'e.g. Dental autoclave' })}
        {input('qty', 'Quantity', { type: 'number', min: 1 })}
        {input('watts', 'Watts', { type: 'number', min: 1, ref: wattsRef, 'aria-invalid': error || undefined, 'aria-describedby': error ? 'custom-error' : undefined })}
        {input('hours', 'Hours a day', { type: 'number', min: 0.5, max: 24, step: 0.5 })}
        <Button type="submit" variant="outline">Add load</Button>
      </div>
      {error && <p className="field-error" id="custom-error">Enter the equipment’s power in watts.</p>}
    </form>
  )
}

function QuoteResult({ quote, onAdjust }) {
  const { openQuote, openPayment, whatsapp } = useSite()
  const { headline } = quote.recommendedSystem
  const message = [
    '*PHALZ SOLAR OFFICIAL QUOTATION*', `• Ref: ${quote.quoteRef}`, `• Client: ${quote.customerName} (${quote.customerLocation})`, `• System: ${headline}`,
    `• Load: ${quote.dailyEnergyKwh} kWh/day | Surge: ${quote.peakSurgeWatts}W`, `• *Total Investment: ${naira(quote.grandTotalNgn)}*`, 'Please confirm installation schedule / payment steps.',
  ].join('\n')
  return (
    <>
      <div className="quote-summary">
        <div><p>{quote.quoteRef}. Valid until {quote.validUntilDisplay}</p><h2>{headline}</h2></div>
        <strong>{naira(quote.grandTotalNgn)}</strong>
      </div>
      <dl className="quote-metrics">
        <div><dt>Daily energy</dt><dd>{quote.dailyEnergyKwh} kWh/day</dd></div>
        <div><dt>Running</dt><dd>{quote.simultaneousWatts} W</dd></div>
        <div><dt>Surge</dt><dd>{quote.peakSurgeWatts} W</dd></div>
        <div><dt>Peak sun hours</dt><dd>{quote.peakSunHours} h</dd></div>
      </dl>
      <QuoteTable quote={quote} />
      {quote.engineeringNote && <p className="small-print">{quote.engineeringNote}</p>}
      <SendToSelf quote={quote} id="calc-self-whatsapp" />
      <div className="button-row">
        <Button onClick={() => openQuote(quote)}>Download or print official quotation</Button>
        <Button variant="outline" onClick={() => openPayment({ title: headline, amountNgn: quote.grandTotalNgn, quoteRef: quote.quoteRef })}>Pay via bank transfer</Button>
        <Button variant="outline" icon="whatsapp" href={whatsapp(message)}>Send to Phalz WhatsApp</Button>
        <Button variant="outline" onClick={onAdjust}>Adjust loads</Button>
      </div>
    </>
  )
}

export default function Calculator() {
  const { logQuote, whatsapp } = useSite()
  const [step, setStep] = useState(1)
  const [rows, setRows] = useState(appliances)
  const [site, setSite] = useState({ region: regions[0][0], mounting: 'roof', property: properties[0][0], season: 'standard', autonomy: '1.0', name: '', phone: '', city: '' })
  const [result, setResult] = useState({ state: 'idle' })
  const topRef = useRef(null)
  const nextId = useRef(1)
  const request = useRef(0)
  const load = calculateLoad(rows)
  const update = (key) => (value) => setSite((current) => ({ ...current, [key]: value }))
  const updateRow = (id) => (change) => setRows((list) => list.map((item) => (item.id === id ? { ...item, ...change } : item)))

  const calculate = async () => {
    const turn = ++request.current
    if (!load.items.length) return setResult({ state: 'empty' })
    setResult({ state: 'loading' })
    try {
      const data = await postJson('/api/quote-calculate', {
        items: load.items, region: site.region, mountingType: site.mounting, monsoonBuffer: site.season === 'monsoon', autonomyFactor: Number(site.autonomy),
        customerName: site.name.trim() || 'Valued Client', customerPhone: site.phone.trim(), customerLocation: site.city.trim() || site.region.split('(')[0].trim(),
      })
      if (turn !== request.current) return
      if (!data.ok || data.isEmpty) return setResult({ state: 'empty' })
      setResult({ state: 'ready', quote: data })
      if (data.customerPhone?.length >= 7 || (data.customerName && data.customerName !== 'Valued Client')) logQuote(data)
    } catch {
      if (turn === request.current) setResult({ state: 'failed' })
    }
  }

  const go = (target) => {
    setStep(target)
    if (target === 4) calculate()
    topRef.current?.scrollIntoView({ block: 'start' })
  }

  const loadMessage = `Hello Phalz Solar, please quote for my loads (${load.dailyKwh} kWh/day, ${load.surgeWatts}W surge):\n${load.items.map((item) => `${item.quantity}× ${item.name}`).join('\n')}`

  return (
    <div className="calculator" ref={topRef}>
      <ol className="step-list">
        {steps.map((name, index) => (
          <li key={name}><button type="button" aria-current={step === index + 1 ? 'step' : undefined} className={index + 1 < step ? 'is-done' : ''} onClick={() => go(index + 1)}><span>{index + 1}</span>{name}</button></li>
        ))}
      </ol>
      <dl className="load-meter" aria-label="Your load so far">
        <div><dt>Daily load</dt><dd>{load.dailyKwh.toFixed(2)} kWh</dd></div>
        <div><dt>Running load</dt><dd>{load.runningWatts.toLocaleString('en-US')} W</dd></div>
        <div><dt>Surge peak</dt><dd>{load.surgeWatts.toLocaleString('en-US')} W</dd></div>
      </dl>

      <div className="calculator-body">
        {step === 1 && (
          <>
            <h2>Configure Your Nigerian Solar Zone &amp; Mounting Structure</h2>
            <p>Unlike generic calculators, Phalz Solar sizes your PV array using real regional Peak Sun Hours (PSH), compressor duty cycles, and motor inrush surge.</p>
            <div className="field-grid">
              <Choice id="calc-region" label="Nigerian Solar Irradiance Belt (Peak Sun Hours)" options={regions} value={site.region} onChange={update('region')} />
              <Choice id="calc-mounting" label="Solar PV Mounting Structure" options={mountings} value={site.mounting} onChange={update('mounting')} />
              <Choice id="calc-property" label="Property Category" options={properties} value={site.property} onChange={update('property')} />
              <Choice id="calc-season" label="Seasonal Rainy-Month PV Buffer" options={seasons} value={site.season} onChange={update('season')} />
            </div>
            <div className="calculator-actions"><Button onClick={() => go(2)}>Configure appliances &amp; surge loads</Button></div>
          </>
        )}
        {step === 2 && (
          <>
            <h2>Select Your Loads &amp; Edit Wattage or Runtime</h2>
            <p>Thermostat-controlled compressors (fridges, freezers, inverter ACs) automatically apply realistic duty cycles and starting surge multipliers.</p>
            <div className="appliance-head" aria-hidden="true"><span>Appliance &amp; surge characteristics</span><span>Quantity</span><span>Watts</span><span>Hours a day</span><span>Net daily</span></div>
            <ul className="appliance-list">
              {rows.map((row) => (
                <ApplianceRow key={row.id} row={row} onChange={updateRow(row.id)} onRemove={row.custom && (() => setRows((list) => list.filter((item) => item.id !== row.id)))} />
              ))}
            </ul>
            <CustomLoad onAdd={(row) => setRows((list) => [...list, { ...row, id: `custom-${nextId.current++}`, custom: true }])} />
            <div className="calculator-actions"><Button variant="outline" onClick={() => go(1)}>Back</Button><Button onClick={() => go(3)}>Set battery autonomy &amp; client info</Button></div>
          </>
        )}
        {step === 3 && (
          <form onSubmit={(event) => { event.preventDefault(); go(4) }}>
            <h2>Personalize Your Official Phalz Solar Quotation</h2>
            <p>Enter your name and WhatsApp number so your generated quotation is addressed to you and ready to download or forward in one tap.</p>
            <div className="field-grid">
              <div className="field"><label htmlFor="calc-name">Client or organization name</label><input id="calc-name" autoComplete="name" placeholder="Printed on your quotation" value={site.name} onChange={(event) => update('name')(event.target.value)} /></div>
              <div className="field"><label htmlFor="calc-phone">Your WhatsApp number</label><input id="calc-phone" type="tel" autoComplete="tel" placeholder="e.g. 0803 123 4567" value={site.phone} onChange={(event) => update('phone')(event.target.value)} /></div>
              <div className="field"><label htmlFor="calc-city">Installation city &amp; state</label><input id="calc-city" placeholder="e.g. Gwarinpa, Abuja" value={site.city} onChange={(event) => update('city')(event.target.value)} /></div>
              <Choice id="calc-autonomy" label="Nighttime LiFePO4 Battery Autonomy Target" options={autonomies} value={site.autonomy} onChange={update('autonomy')} />
            </div>
            <div className="calculator-actions"><Button variant="outline" onClick={() => go(2)}>Back to appliances</Button><Button type="submit">Calculate accurate cost &amp; draft quotation</Button></div>
          </form>
        )}
        {step === 4 && (
          <div aria-live="polite">
            {result.state === 'loading' && <><h2>Preparing your quotation</h2><p>Calculating exact engineering sizing &amp; itemized quotation…</p></>}
            {result.state === 'empty' && (
              <><h2>Please add at least 1 appliance in Step 2</h2><p>Set a quantity, wattage and daily hours for at least one appliance.</p><div className="calculator-actions"><Button onClick={() => go(2)}>Choose appliances</Button></div></>
            )}
            {result.state === 'failed' && (
              <>
                <h2>Unable to calculate quote right now</h2>
                <p>Please check your connection and try again, or send us your loads on WhatsApp.</p>
                <div className="calculator-actions"><Button onClick={calculate}>Try again</Button><Button variant="outline" icon="whatsapp" href={whatsapp(loadMessage)}>WhatsApp desk</Button></div>
              </>
            )}
            {result.state === 'ready' && <QuoteResult key={result.quote.quoteRef} quote={result.quote} onAdjust={() => go(2)} />}
          </div>
        )}
      </div>
    </div>
  )
}
