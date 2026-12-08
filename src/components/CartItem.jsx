// Danly Dela Cruz, danlydelacruz@gmail.com
// One row inside the cart panel: name, price, - / + buttons and a remove button.
import { BsTrash } from 'react-icons/bs'
import { formatPeso } from '../utils/format.js'

const qtyButton =
  'cursor-pointer rounded-sm border border-[#6c757d] px-2 py-1 text-sm text-[#6c757d] transition-colors hover:bg-[#6c757d] hover:text-white'

// Gets one cart item (product info + qty) and two functions from the parent.
// The buttons call those functions with this item's id; the parent updates the cart state.
export default function CartItem({ item, onChangeQty, onRemove }) {
  const { id, name, price, qty } = item

  return (
    <div className="border-b border-[#dee2e6] py-4">
      <div className="flex justify-between">
        <strong>{name}</strong>
        <span>{formatPeso(price)}</span>
      </div>
      <div className="mt-2 flex items-center gap-2">
        {/* -1 / +1 change the quantity. In Order.jsx, a quantity below 1 removes the item */}
        <button type="button" className={qtyButton} aria-label="Less" onClick={() => onChangeQty(id, -1)}>
          -
        </button>
        <span>{qty}</span>
        <button type="button" className={qtyButton} aria-label="More" onClick={() => onChangeQty(id, 1)}>
          +
        </button>
        <button
          type="button"
          aria-label="Remove"
          onClick={() => onRemove(id)}
          className="ms-auto cursor-pointer rounded-sm border border-[#dc3545] px-2 py-1 text-sm text-[#dc3545] transition-colors hover:bg-[#dc3545] hover:text-white"
        >
          <BsTrash />
        </button>
      </div>
    </div>
  )
}
