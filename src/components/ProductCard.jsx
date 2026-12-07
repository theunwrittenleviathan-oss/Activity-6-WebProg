// Danly Dela Cruz, danlydelacruz@gmail.com
// One menu item (step 12). Receives the product object through props. The "+" button is added in step 14.
import { formatPeso } from '../utils/format.js'

export default function ProductCard({ product }) {
  const { name, desc, price, img } = product

  return (
    <div className="flex h-full rounded-md border border-cream">
      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-2 text-xl leading-[1.2]">{name}</h3>
        <p className="text-sm leading-normal">{desc}</p>
        <p className="mt-auto mb-0 font-bold">{formatPeso(price)}</p>
      </div>

      <div className="relative m-2 w-[140px] shrink-0">
        <div className="aspect-square">
          <img src={`/images/${img}`} alt={name} className="h-full w-full object-cover" />
        </div>
      </div>
    </div>
  )
}
