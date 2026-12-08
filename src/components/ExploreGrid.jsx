// Danly Dela Cruz, danlydelacruz@gmail.com
// A row of cake cards on Home.
import { Link } from 'react-router'

// One card
function ExploreCard({ title, description, to }) {
  return (
    <Link to={to} className="block p-4 text-cream">
      <h3>{title}</h3>
      <p className="mb-0">{description}</p>
    </Link>
  )
}

export default function ExploreGrid({ items }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {/* One card per item */}
      {items.map((item) => (
        <ExploreCard key={item.id} title={item.title} description={item.description} to="/order" />
      ))}
    </div>
  )
}
