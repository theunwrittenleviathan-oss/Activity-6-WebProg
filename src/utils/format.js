// Danly Dela Cruz, danlydelacruz@gmail.com
// Small helper functions used by more than one component.

// Today as yyyy-mm-dd (the format <input type="date"> uses)
export function todayString() {
  const d = new Date()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}
