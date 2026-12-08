// Danly Dela Cruz, danlydelacruz@gmail.com
// Footer. Everything comes in through props; links and social icons are rendered with .map().
// All the footer content arrives as props (destructured here), so the component has no hard-coded text.
export default function Footer({ brand, iconSrc, address, phone, email, year, links, socials }) {
  return (
    <footer className="bg-cream py-12 text-brown">
      <div className="container-bs">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="text-display-5 font-normal">{brand}</h2>
            <img src={iconSrc} alt="Bakebox icon" className="mb-2 block h-10" />
            <p className="mb-0">{address}</p>
          </div>

          <div className="md:text-right">
            <ul className="mb-4">
              {/* .map() with key: one <li> per footer link (Privacy, Terms, Refund) */}
              {links.map((link) => (
                <li key={link.id}>
                  <a href={link.href} className="hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p>
              {phone}
              <br />
              {email}
            </p>
            <div className="flex gap-4 text-2xl leading-normal md:justify-end">
              {/* Destructuring inside .map(): each social object is split into id, name and Icon.
                  CHANGED FROM BOOTSTRAP: <i class="bi bi-instagram"> icon fonts became react-icons components. */}
              {socials.map(({ id, name, Icon }) => (
                <a key={id} href="#" aria-label={name} className="flex h-9 items-center">
                  <Icon />
                </a>
              ))}
            </div>
            <p className="mt-4 mb-0 text-sm leading-normal">
              &copy; {year} {brand}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
