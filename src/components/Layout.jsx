// Danly Dela Cruz, danlydelacruz@gmail.com
// Layout shared by every page: Navbar on top, the current page in the middle (<Outlet />), Footer at the bottom.
import { Outlet } from 'react-router'
import { contact, footerLinks, navLinks, socials } from '../data/siteInfo.js'
import Footer from './Footer.jsx'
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
      <Footer {...contact} iconSrc="/images/footer-icon.png" links={footerLinks} socials={socials} />
    </div>
  )
}
