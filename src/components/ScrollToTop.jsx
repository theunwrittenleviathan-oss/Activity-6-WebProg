// Danly Dela Cruz, danlydelacruz@gmail.com
// React Router does not reset the scroll position by itself, so go back to the top on every page change.
import { useEffect } from 'react'
import { useLocation } from 'react-router'

// A component that shows nothing (returns null). It only runs an effect.
// With separate HTML files the browser always opened a page at the top; a single-page app needs this instead.
export default function ScrollToTop() {
  // pathname is the current address, for example "/order"
  const { pathname } = useLocation()

  // Runs every time pathname changes, i.e. on every page change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
