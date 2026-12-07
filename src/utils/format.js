// Danly Dela Cruz, danlydelacruz@gmail.com
// Small helper functions used by more than one component.

// 450 -> "₱450.00"
export function formatPeso(amount) {
  return '₱' + amount.toFixed(2)
}

// Today as yyyy-mm-dd (the format <input type="date"> uses)
export function todayString() {
  const d = new Date()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

// "2026-12-08" -> "December 8, 2026"
export function formatLongDate(dateString) {
  const d = new Date(dateString + 'T00:00:00')
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}
