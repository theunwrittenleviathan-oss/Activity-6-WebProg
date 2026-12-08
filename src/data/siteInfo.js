// Danly Dela Cruz, danlydelacruz@gmail.com
// Data shared by the Navbar and Footer. Each array is rendered with .map().
// react-icons replaces the Bootstrap Icons font. Each icon is a React component (BsInstagram = Bootstrap's "bi-instagram").
import { BsFacebook, BsInstagram, BsLinkedin, BsTiktok, BsTwitter, BsYoutube } from 'react-icons/bs'

// Navbar links. "to" is a route path from App.jsx, not a file name like "order.html".
export const navLinks = [
  { id: 1, label: 'Reservation', to: '/reservation' },
  { id: 2, label: 'Order', to: '/order' },
]

export const footerLinks = [
  { id: 1, label: 'Privacy Policy', href: '#' },
  { id: 2, label: 'Terms & Conditions', href: '#' },
  { id: 3, label: 'Refund Policy', href: '#' },
]

// The icon component itself is stored in the object. The property is named "Icon" with a capital I
// because JSX only treats names that start with a capital letter as components (<Icon />).
export const socials = [
  { id: 1, name: 'Instagram', Icon: BsInstagram },
  { id: 2, name: 'Facebook', Icon: BsFacebook },
  { id: 3, name: 'Twitter', Icon: BsTwitter },
  { id: 4, name: 'LinkedIn', Icon: BsLinkedin },
  { id: 5, name: 'YouTube', Icon: BsYoutube },
  { id: 6, name: 'TikTok', Icon: BsTiktok },
]

// Footer details. Layout passes this whole object to Footer with the spread syntax {...contact}.
export const contact = {
  brand: 'Bakebox',
  address: '123 Bakebox St., Makati 1649, Philippines',
  phone: '+63 954 335 3530',
  email: 'laranabakebox@gmail.com',
  year: 2026,
}
