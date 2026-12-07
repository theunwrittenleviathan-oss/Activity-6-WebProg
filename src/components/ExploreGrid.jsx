// Danly Dela Cruz, danlydelacruz@gmail.com
// A row of "Explore" cards. Each card gets its data through props (object destructuring).
import { Link } from 'react-router'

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
      {items.map((item) => (
        <ExploreCard key={item.id} title={item.title} description={item.description} to="/order" />
      ))}
    </div>
  )
}
