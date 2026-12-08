// Danly Dela Cruz, danlydelacruz@gmail.com
// Navbar. useState toggles the mobile menu. Links are rendered from the "links" prop with .map().
import { useState } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'
import { Link, NavLink } from 'react-router'

// { links, logoSrc } = props destructuring: we pull the two props out of the props object by name
export default function Navbar({ links, logoSrc }) {
  // useState #1: is the mobile menu open? (false at the start)
  // CHANGED FROM BOOTSTRAP: Bootstrap's JavaScript opened the menu through its data-bs-toggle attribute.
  // Now React keeps the open/closed value in state and re-renders the menu when it changes.
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="flex flex-wrap items-center justify-between rounded-b-[3rem] border-b-2 border-cream bg-brown px-3 py-2 md:flex-nowrap md:px-12">
      {/* <Link> instead of <a href="index.html">: it changes the page WITHOUT reloading the browser */}
      <Link to="/" className="mr-4 py-[0.3125rem]" onClick={() => setMenuOpen(false)}>
        <img src={logoSrc} alt="Bakebox logo" className="h-[60px]" />
      </Link>

      {/* Hamburger button: only visible below the md breakpoint */}
      <button
        type="button"
        className="cursor-pointer rounded-md border border-white/10 px-3 py-1 text-2xl text-white/75 md:hidden"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        aria-controls="menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {/* Ternary (condition ? a : b): show an X icon while open, the hamburger icon while closed */}
        {menuOpen ? <HiX /> : <HiMenu />}
      </button>

      {/* Template literal picks the class: "block" (shown) or "hidden". From md (768px) up, md:flex always shows it */}
      <div id="menu" className={`${menuOpen ? 'block' : 'hidden'} basis-full grow md:flex md:basis-auto`}>
        <ul className="flex flex-col md:ms-auto md:flex-row md:gap-6">
          {/* .map() turns each object in the links array into an <li>. key={link.id} lets React track each item */}
          {links.map((link) => (
            <li key={link.id}>
              {/* NavLink knows if its page is the current one (isActive), so the underline is added automatically.
                  The Bootstrap version had to hard-code class="active" in each HTML file. */}
              <NavLink
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block border-b-2 py-2 font-playfair text-[1.1rem] text-cream hover:text-white md:px-2 ${
                    isActive ? 'border-cream' : 'border-transparent'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
