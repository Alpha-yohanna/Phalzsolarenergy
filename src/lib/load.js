// Load arithmetic carried over unchanged from the original calculator. Equipment sizing and
// pricing are done by the backend at /api/quote-calculate, never in the browser.
export const customLoad = { surge: 1.8, duty: 0.9, night: 0.4 }

export const toNumber = (value) => {
  const number = parseFloat(value)
  return Number.isFinite(number) && number >= 0 ? number : 0
}

export function readRow(row) {
  const qty = Math.min(500, Math.floor(toNumber(row.qty)))
  const watts = Math.min(150000, toNumber(row.watts))
  const hours = Math.min(24, toNumber(row.hours))
  const active = qty > 0 && watts > 0 && hours > 0
  return { qty, watts, hours, dailyWh: active ? Math.round(qty * watts * hours * row.duty) : 0 }
}

export function calculateLoad(rows) {
  const items = []
  let totalWh = 0
  let runningWatts = 0
  let largestExtraSurge = 0
  for (const row of rows) {
    const { qty, watts, hours, dailyWh } = readRow(row)
    if (dailyWh <= 0) continue
    totalWh += dailyWh
    runningWatts += qty * watts * (row.duty < 1 ? 0.85 : 1)
    largestExtraSurge = Math.max(largestExtraSurge, watts * (row.surge - 1))
    items.push({ name: row.name, quantity: qty, ratedWatts: watts, hoursPerDay: hours, surgeMultiplier: row.surge, dutyCycle: row.duty, nightShare: row.night })
  }
  const diversity = items.length >= 4 ? 0.82 : 0.92
  return {
    items,
    dailyKwh: Math.round((totalWh / 1000) * 100) / 100,
    runningWatts: Math.round(runningWatts * diversity),
    surgeWatts: Math.round(runningWatts * diversity + largestExtraSurge),
  }
}
