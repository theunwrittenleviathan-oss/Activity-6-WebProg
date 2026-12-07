// Danly Dela Cruz, danlydelacruz@gmail.com
// Data shared by the Navbar and Footer. Each array is rendered with .map().
import { BsFacebook, BsInstagram, BsLinkedin, BsTiktok, BsTwitter, BsYoutube } from 'react-icons/bs'

export const navLinks = [
  { id: 1, label: 'Reservation', to: '/reservation' },
  { id: 2, label: 'Order', to: '/order' },
]

export const footerLinks = [
  { id: 1, label: 'Privacy Policy', href: '#' },
  { id: 2, label: 'Terms & Conditions', href: '#' },
  { id: 3, label: 'Refund Policy', href: '#' },
]

export const socials = [
  { id: 1, name: 'Instagram', Icon: BsInstagram },
  { id: 2, name: 'Facebook', Icon: BsFacebook },
  { id: 3, name: 'Twitter', Icon: BsTwitter },
  { id: 4, name: 'LinkedIn', Icon: BsLinkedin },
  { id: 5, name: 'YouTube', Icon: BsYoutube },
  { id: 6, name: 'TikTok', Icon: BsTiktok },
]

export const contact = {
  brand: 'Bakebox',
  address: '123 Bakebox St., Makati 1649, Philippines',
  phone: '+63 954 335 3530',
  email: 'laranabakebox@gmail.com',
  year: 2026,
}
