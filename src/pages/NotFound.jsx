// Danly Dela Cruz, danlydelacruz@gmail.com
// Shown when the URL does not match any route. (A nicer button comes in step 5.)
import { Link } from 'react-router'

export default function NotFound() {
  return (
    <div className="container-bs py-24 text-center">
      <h1 className="text-display-3 font-normal">Page not found</h1>
      <p className="mb-6">Sorry, we could not find that page.</p>
      <Link to="/" className="underline">
        Back to Home
      </Link>
    </div>
  )
}
