// Danly Dela Cruz, danlydelacruz@gmail.com
// Slide-in cart (replaces the Bootstrap offcanvas). "open" comes from the parent as a prop.
import { useEffect } from 'react'
import { HiX } from 'react-icons/hi'
import { formatPeso } from '../utils/format.js'
import Button from './Button.jsx'
import CartItem from './CartItem.jsx'

// "open" is a boolean prop from Order.jsx. When it changes, the classes below slide the panel in or out.
// CHANGED FROM BOOTSTRAP: data-bs-toggle="offcanvas" and bootstrap.Offcanvas...hide() did this before.
export default function CartPanel({ open, items, total, onClose, onChangeQty, onRemove, onPlaceOrder }) {
  // Escape closes the panel while it is open
  useEffect(() => {
    if (!open) return
    function handleKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  return (
    <>
      {/* Dark backdrop: clicking it closes the cart */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-[1040] bg-black/50 transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* translate-x-full = pushed off-screen to the right; translate-x-0 = in view. transition-all animates the slide */}
      <aside
        aria-hidden={!open}
        aria-labelledby="cart-title"
        className={`fixed inset-y-0 right-0 z-[1045] flex w-[400px] max-w-full flex-col bg-cream text-brown transition-all duration-300 ${
          open ? 'visible translate-x-0' : 'invisible translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4">
          <h2 id="cart-title" className="mb-0 text-h3">
            Your Cart
          </h2>
          <button type="button" aria-label="Close" onClick={onClose} className="cursor-pointer opacity-50 hover:opacity-75">
            <HiX size={20} />
          </button>
        </div>

        <div className="flex grow flex-col overflow-y-auto p-4 pt-0">
          <div>
            {/* Ternary: show "empty" text when there are no items, otherwise one CartItem per item (.map() with key) */}
            {items.length === 0 ? (
              <p className="my-6 text-center">Your cart is empty.</p>
            ) : (
              items.map((item) => <CartItem key={item.id} item={item} onChangeQty={onChangeQty} onRemove={onRemove} />)
            )}
          </div>

          <div className="mt-auto">
            <div className="mb-4 flex justify-between text-xl leading-normal font-bold">
              <span>Total</span>
              <span>{formatPeso(total)}</span>
            </div>
            <Button variant="brown" className="w-full" onClick={onPlaceOrder}>
              Place order
            </Button>
          </div>
        </div>
      </aside>
    </>
  )
}
