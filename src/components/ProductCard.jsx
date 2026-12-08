// Danly Dela Cruz, danlydelacruz@gmail.com
// One menu item. Receives the product object and an onAdd callback through props.
import { formatPeso } from '../utils/format.js'
import Button from './Button.jsx'

// CHANGED FROM BOOTSTRAP: each card used to be one long HTML string glued together with + inside showTab().
// Now it is a component that gets one product object through props.
export default function ProductCard({ product, onAdd }) {
  // Object destructuring: take the fields we need out of the product object
  const { id, name, desc, price, img } = product

  return (
    <div className="flex h-full rounded-md border border-cream">
      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-2 text-xl leading-[1.2]">{name}</h3>
        <p className="text-sm leading-normal">{desc}</p>
        <p className="mt-auto mb-0 font-bold">{formatPeso(price)}</p>
      </div>

      <div className="relative m-2 w-[140px] shrink-0">
        <div className="aspect-square">
          {/* Template literal builds the image path, for example /images/croissant.jpg */}
          <img src={`/images/${img}`} alt={name} className="h-full w-full object-cover" />
        </div>
        <Button
          variant="creamFill"
          size="sm"
          square
          className="absolute right-0 bottom-0"
          aria-label={`Add ${name}`}
          // The card does not change the cart itself. It calls onAdd (a function passed down from Order.jsx) with its id.
          onClick={() => onAdd(id)}
        >
          +
        </Button>
      </div>
    </div>
  )
}
