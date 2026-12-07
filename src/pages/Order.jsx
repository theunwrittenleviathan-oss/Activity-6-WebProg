// Danly Dela Cruz, danlydelacruz@gmail.com
// Order page (step 12): the banner and every product in a grid, rendered from the products array with .map().
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/menu.js'

export default function Order() {
  return (
    <div className="pb-12">
      {/* Banner */}
      <img src="/images/order-hero.jpg" alt="Cakes and pastries" className="h-[280px] w-full object-cover" />
      <div className="container-bs py-12 text-center">
        <h1 className="text-display-3 font-normal">Online Ordering</h1>
        <p className="mb-0">You can order online! Browse our menu items and choose what you&apos;d like to order from us.</p>
      </div>

      {/* Products */}
      <div className="container-bs py-6">
        <h2 className="mb-6">Our Menu</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
