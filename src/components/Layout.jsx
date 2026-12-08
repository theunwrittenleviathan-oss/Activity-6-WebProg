// Danly Dela Cruz, danlydelacruz@gmail.com
// Layout shared by every page: Navbar on top, the current page in the middle (<Outlet />), Footer at the bottom.
// CHANGED FROM BOOTSTRAP: the navbar and footer HTML were copy-pasted into all 3 HTML files.
// Now they are written once and reused, so a change to the footer only happens in one place.
import { Outlet } from 'react-router'
import { contact, footerLinks, navLinks, socials } from '../data/siteInfo.js'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'
import ScrollToTop from './ScrollToTop.jsx'

export default function Layout() {
  return (
    // flex + min-h-screen + grow on <main> keeps the footer at the bottom
    // (same idea as the Bootstrap body classes d-flex, flex-column and min-vh-100 on the old pages)
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      {/* Props: the Navbar receives its links array and logo path from here */}
      <Navbar links={navLinks} logoSrc="/images/logo.png" />
      <main className="grow">
        {/* <Outlet /> is the spot where the current page (Home, Reservation or Order) is shown */}
        <Outlet />
      </main>
      {/* {...contact} is the spread syntax: it passes brand, address, phone, email and year as separate props */}
      <Footer {...contact} iconSrc="/images/footer-icon.png" links={footerLinks} socials={socials} />
    </div>
  )
}
