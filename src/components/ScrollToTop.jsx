// Danly Dela Cruz, danlydelacruz@gmail.com
// Jumps back to the top when you change pages.
import { useEffect } from 'react'
import { useLocation } from 'react-router'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
