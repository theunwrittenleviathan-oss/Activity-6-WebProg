// Danly Dela Cruz, danlydelacruz@gmail.com
// Shows up when the address doesn't exist.
import { Link } from 'react-router'
import Button from '../components/Button.jsx'

export default function NotFound() {
  return (
    <div className="container-bs py-24 text-center">
      <h1 className="text-display-3 font-normal">Page not found</h1>
      <p className="mb-6">Sorry, we could not find that page.</p>
      <Button as={Link} to="/" variant="creamFill" size="lg" pill>
        Back to Home
      </Button>
    </div>
  )
}
