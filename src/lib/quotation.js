import { naira } from './format.js'

const escapeHtml = (value) => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function quotationText(quote, banks, forCustomer) {
  const lines = [
    forCustomer ? '*MY OFFICIAL PHALZ SOLAR ENERGY QUOTATION*' : '*HELLO PHALZ SOLAR — OFFICIAL QUOTATION ENQUIRY*',
    `• *Ref:* ${quote.quoteRef}`,
    `• *Date:* ${quote.createdDateDisplay}`,
    `• *Client:* ${quote.customerName || 'Valued Client'} (${quote.customerLocation || 'Nigeria'})`,
    `• *System:* ${quote.recommendedSystem?.headline ?? 'Custom Solar Solution'}`,
  ]
  if (quote.dailyEnergyKwh) lines.push(`• *Load Profile:* ${quote.dailyEnergyKwh} kWh/day | Surge: ${quote.peakSurgeWatts || 0}W`)
  lines.push('', '*ITEMIZED SCOPE:*')
  quote.lineItems.forEach((item, index) => lines.push(`${index + 1}. ${item.qty}× ${item.description} — ${naira(item.lineTotalNgn)}`))
  lines.push('', `*TOTAL INVESTMENT: ${naira(quote.grandTotalNgn)}*`)
  if (banks.length) {
    lines.push('', '*BANK TRANSFER DETAILS:*')
    banks.forEach((bank) => lines.push(`• ${bank.bankName} | Acct: ${bank.accountNumber} | Name: ${bank.accountName}`))
  }
  if (!forCustomer) lines.push('', 'Please confirm availability & installation schedule for this quotation.')
  return lines.join('\n')
}

const styles = `*{box-sizing:border-box}body{font:14px/1.5 "Segoe UI",Arial,sans-serif;margin:0;padding:28px;color:#101c2c;background:#f5f7fa}.sheet{max-width:840px;margin:0 auto;background:#fff;padding:34px}
.top{display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;background:#101f33;color:#fff;padding:22px 26px;border-bottom:4px solid #e0b655}.top,th{print-color-adjust:exact;-webkit-print-color-adjust:exact}.top h1{margin:2px 0 4px;font-size:21px}.top p{margin:0;font-size:12px;color:#cbd5e1}.top .gold{color:#e0b655}
.meta{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:20px 0;padding:14px 18px;background:#f5f7fa}table{width:100%;border-collapse:collapse;margin:16px 0}th{background:#101f33;color:#fff;padding:10px;text-align:left}td{padding:10px;border-bottom:1px solid #dbe2ea;vertical-align:top}small{color:#475569}.c{text-align:center}.r{text-align:right;white-space:nowrap}
.total{margin:14px 0 24px;text-align:right}.total strong{display:block;font-size:26px}h2{font-size:15px}.bank{margin-bottom:10px;padding-left:12px;border-left:4px solid #e0b655}.bar{max-width:840px;margin:0 auto 14px;text-align:right}button{padding:10px 18px;border:0;border-radius:4px;background:#173f68;color:#fff;font-weight:600;cursor:pointer}
@media(max-width:600px){body{padding:0}.sheet{padding:16px}.meta{grid-template-columns:1fr}td,th{padding:8px 5px}}@media print{body{background:#fff;padding:0}.sheet{padding:0}.bar{display:none}}`

export function quotationDocument(quote, banks, company) {
  const e = escapeHtml
  const rows = quote.lineItems.map((item, index) => `<tr><td>${index + 1}</td><td><strong>${e(item.description)}</strong><br><small>${e(item.spec)}</small></td><td class="c">${e(item.qty)}</td><td class="r">${naira(item.unitPriceNgn)}</td><td class="r"><strong>${naira(item.lineTotalNgn)}</strong></td></tr>`).join('')
  const accounts = banks.map((bank) => `<div class="bank"><strong>${e(bank.bankName)}</strong>: <b>${e(bank.accountNumber)}</b><br>Account name: <strong>${e(bank.accountName)}</strong> (${e(bank.accountType || 'Corporate')})<br><small>${e(bank.instructions)}</small></div>`).join('')
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Quotation ${e(quote.quoteRef)} - Phalz Solar Energy Limited</title><style>${styles}</style></head><body>
<div class="bar"><button onclick="window.print()">Print / Save as PDF</button></div><div class="sheet"><div class="top"><div><p class="gold">Official engineering quotation • RC: 9848139</p><h1>PHALZ SOLAR ENERGY LIMITED</h1><p>No. 8, 2nd Floor, Day &amp; Night Plaza, Abuja-Keffi Road, Mararaba</p><p>Tel: ${e(company.phoneDisplay)}</p></div><div><p><strong>${e(quote.quoteRef)}</strong></p><p>Issued: ${e(quote.createdDateDisplay)}</p><p class="gold">Valid until: ${e(quote.validUntilDisplay)}</p></div></div>
<div class="meta"><div><strong>Prepared for:</strong> ${e(quote.customerName || 'Valued Client')}<br><strong>Location:</strong> ${e(quote.customerLocation || 'Nigeria')}${quote.customerPhone ? `<br><strong>Phone:</strong> ${e(quote.customerPhone)}` : ''}</div><div><strong>Recommended system:</strong> ${e(quote.recommendedSystem?.headline ?? 'Custom Solar Package')}${quote.dailyEnergyKwh ? `<br><strong>Load and surge:</strong> ${e(quote.dailyEnergyKwh)} kWh/day • ${e(quote.peakSurgeWatts)}W peak surge` : ''}</div></div>
<table><thead><tr><th>#</th><th>Item and engineering specification</th><th class="c">Qty</th><th class="r">Unit price</th><th class="r">Line total</th></tr></thead><tbody>${rows}</tbody></table><div class="total">Complete turnkey total (NGN)<strong>${naira(quote.grandTotalNgn)}</strong></div>
${accounts ? `<h2>Official corporate bank transfer payment details</h2>${accounts}` : ''}<p><small>${e(quote.engineeringNote)}</small></p></div></body></html>`
}
