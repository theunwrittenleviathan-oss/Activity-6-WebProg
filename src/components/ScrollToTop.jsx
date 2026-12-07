// Danly Dela Cruz, danlydelacruz@gmail.com
// React Router does not reset the scroll position by itself, so go back to the top on every page change.
import { useEffect } from 'react'
import { useLocation } from 'react-router'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
