// Danly Dela Cruz, danlydelacruz@gmail.com
// Small helper functions used by more than one component.
// CHANGED FROM BOOTSTRAP: these were inside the big script.js. Now they are exported so any file can import them.

// 450 -> "₱450.00"
// (this is the old money() function, renamed)
export function formatPeso(amount) {
  return '₱' + amount.toFixed(2)
}

// Today as yyyy-mm-dd (the format <input type="date"> uses)
// Same logic as the old todayString(), but with const and a template literal instead of var and +.
export function todayString() {
  const d = new Date()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

// "2026-12-08" -> "December 8, 2026"
// Adding 'T00:00:00' makes the date use local time, so it does not shift to the day before.
export function formatLongDate(dateString) {
  const d = new Date(dateString + 'T00:00:00')
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}
