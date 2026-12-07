// Danly Dela Cruz, danlydelacruz@gmail.com
// Layout shared by every page. Each page is shown where <Outlet /> is. Navbar and Footer come in the next steps.
import { Outlet } from 'react-router'
import ScrollToTop from './ScrollToTop.jsx'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <main className="grow">
        <Outlet />
      </main>
    </div>
  )
}
