// Danly Dela Cruz, danlydelacruz@gmail.com
// Every page gets this: navbar on top, footer at the bottom.
// Written once, instead of copied into 3 HTML files like before.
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
        {/* The current page shows up here */}
        <Outlet />
      </main>
      <Footer {...contact} iconSrc="/images/footer-icon.png" links={footerLinks} socials={socials} />
    </div>
  )
}
