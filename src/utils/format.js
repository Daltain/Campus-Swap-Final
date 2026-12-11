export function formatPrice(amount) {
  return `${Math.round(amount).toLocaleString('en-US')} BDT`
}

export function formatShortPrice(amount) {
  return `৳${Math.round(amount).toLocaleString('en-US')}`
}
