export function completedMonthCost(store, meter, start, today, tariff) {
  if (start >= today) return undefined
  const summary = store.summaryFor(meter, start, today, false)
  if (!summary || summary.hasMissing || summary.totalH !== (today - start) / 3600000) return undefined
  return store.touCost(meter, start, today, tariff)?.baht
}

export function forecast(cost, year, month, day, budget) {
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate()
  if (!Number.isFinite(cost) || cost < 0 || day <= 1 || day > days) return null
  const projected = cost * days / (day - 1)
  if (!Number.isFinite(budget) || budget <= 0) return { projected }
  return {
    projected,
    gap: projected - budget,
    daily: Math.max(0, budget - cost) / (days - day + 1),
  }
}
