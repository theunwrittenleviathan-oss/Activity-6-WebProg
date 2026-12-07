// Danly Dela Cruz, danlydelacruz@gmail.com
// Layout shared by every page: Navbar on top, the current page in the middle (<Outlet />). Footer comes in step 4.
import { Outlet } from 'react-router'
import { navLinks } from '../data/siteInfo.js'
import Navbar from './Navbar.jsx'
import ScrollToTop from './ScrollToTop.jsx'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar links={navLinks} logoSrc="/images/logo.png" />
      <main className="grow">
        <Outlet />
      </main>
    </div>
  )
}
