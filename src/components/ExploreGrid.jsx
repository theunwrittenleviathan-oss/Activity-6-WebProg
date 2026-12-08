// Danly Dela Cruz, danlydelacruz@gmail.com
// A row of "Explore" cards. Each card gets its data through props (object destructuring).
import { Link } from 'react-router'

// Small component used only in this file, so it is not exported.
function ExploreCard({ title, description, to }) {
  return (
    <Link to={to} className="block p-4 text-cream">
      <h3>{title}</h3>
      <p className="mb-0">{description}</p>
    </Link>
  )
}

// Home calls this twice: items.slice(0, 3) for the top row and items.slice(3) for the bottom row.
// CHANGED FROM BOOTSTRAP: 6 hand-written card blocks became 1 array + 1 .map().
export default function ExploreGrid({ items }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {/* Each item becomes an ExploreCard. Its data is passed down as props; key uses the unique id */}
      {items.map((item) => (
        <ExploreCard key={item.id} title={item.title} description={item.description} to="/order" />
      ))}
    </div>
  )
}
