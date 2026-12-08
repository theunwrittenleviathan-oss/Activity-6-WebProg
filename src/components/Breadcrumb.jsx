// Danly Dela Cruz, danlydelacruz@gmail.com
// Breadcrumb trail. "items" is an array of { label, to }; the last one is the current page.
import { Link } from 'react-router'

export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="breadcrumb">
      <ol className="mb-4 flex flex-wrap">
        {/* .map() also gives the position (i). The last item is the current page, so it is plain text, not a link */}
        {items.map((item, i) => {
          const isLast = i === items.length - 1
          return (
            <li
              key={item.label}
              aria-current={isLast ? 'page' : undefined}
              // Tailwind's before: adds the "/" separator in front of every item except the first
              className={i > 0 ? "pl-2 before:pr-2 before:content-['/']" : ''}
            >
              {isLast ? item.label : (
                <Link to={item.to} className="underline">
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
