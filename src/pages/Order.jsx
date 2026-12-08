// Danly Dela Cruz, danlydelacruz@gmail.com
// Order page. All the shared state (current menu, tab, cart, cart panel, toast) lives here and is passed
// down to the child components through props ("lifting state up").
import { useCallback, useState } from 'react'
import CartBar from '../components/CartBar.jsx'
import CartPanel from '../components/CartPanel.jsx'
import MenuSwitcher from '../components/MenuSwitcher.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Toast from '../components/Toast.jsx'
import { menus, products } from '../data/menu.js'

export default function Order() {
  // 5 pieces of state. CHANGED FROM BOOTSTRAP: script.js kept "var cart = []" and redrew the HTML by hand
  // with updateCart(). Now, when state changes, React re-renders the parts of the page that use it.
  const [menuKey, setMenuKey] = useState('cakes')
  const [activeTab, setActiveTab] = useState(menus.cakes.tabs[0])
  const [cart, setCart] = useState([]) // [{ id, qty }]
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(null) // { id, type, message } or null

  // useCallback keeps the SAME function between renders. Toast and CartPanel use these functions inside
  // useEffect, so a brand-new function on every render would restart their timer / listener.
  const closeToast = useCallback(() => setToast(null), [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  // --- derived data (no extra state needed) ---
  // These are recalculated from state on every render, so they can never be out of date.
  const visibleProducts = products.filter((p) => p.tab === activeTab) // the tab filter
  // The cart only stores { id, qty }. Here each entry is joined with its full product info (spread ... copies the fields)
  const cartItems = cart.map((c) => ({ ...products.find((p) => p.id === c.id), qty: c.qty }))
  // reduce() adds everything up: total number of items and total price
  const count = cartItems.reduce((sum, item) => sum + item.qty, 0)
  const total = cartItems.reduce((sum, item) => sum + item.qty * item.price, 0)

  // --- event handlers ---
  function chooseMenu(key) {
    setMenuKey(key)
    setActiveTab(menus[key].tabs[0]) // jump to the first tab of the new menu
  }

  // Immutable update: never change the old array (no push, no qty++). Build a new array instead,
  // because React compares old vs new state to know it has to re-render.
  // Already in the cart -> map() makes a copy with qty + 1. Not in the cart -> spread the old items and add a new one.
  function addToCart(id) {
    setCart((prev) =>
      prev.some((c) => c.id === id)
        ? prev.map((c) => (c.id === id ? { ...c, qty: c.qty + 1 } : c))
        : [...prev, { id, qty: 1 }],
    )
  }

  function changeQty(id, amount) {
    // quantity below 1 removes the item
    setCart((prev) => prev.map((c) => (c.id === id ? { ...c, qty: c.qty + amount } : c)).filter((c) => c.qty >= 1))
  }

  // filter() keeps every item except the one with this id
  function removeItem(id) {
    setCart((prev) => prev.filter((c) => c.id !== id))
  }

  function placeOrder() {
    // Empty cart -> yellow warning toast and stop here
    if (cart.length === 0) {
      setToast({ id: Date.now(), type: 'warning', message: 'Your cart is empty.' })
      return
    }
    // Otherwise: empty the cart, close the panel, show the green success toast.
    // Date.now() gives each toast a new id, which is used as its key below.
    setCart([])
    setCartOpen(false)
    setToast({ id: Date.now(), type: 'success', message: 'Order placed, thank you!' })
  }

  return (
    <div className="pb-12">
      {/* Banner */}
      <img src="/images/order-hero.jpg" alt="Cakes and pastries" className="h-[280px] w-full object-cover" />
      <div className="container-bs py-12 text-center">
        <h1 className="text-display-3 font-normal">Online Ordering</h1>
        <p className="mb-0">You can order online! Browse our menu items and choose what you&apos;d like to order from us.</p>
      </div>

      {/* Lifting state up: MenuSwitcher shows the current menu/tab and calls these functions to change them */}
      <MenuSwitcher
        menus={menus}
        menuKey={menuKey}
        onMenuChange={chooseMenu}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Products */}
      <div className="container-bs py-6">
        <h2 className="mb-6">{menus[menuKey].title}</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* .map() with key: one ProductCard per product in the active tab. addToCart is passed down as onAdd */}
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={addToCart} />
          ))}
        </div>
      </div>

      {/* The bar, the panel and the toast all read from the same state, so they always agree */}
      <CartBar count={count} total={total} onOpen={() => setCartOpen(true)} />
      <CartPanel
        open={cartOpen}
        items={cartItems}
        total={total}
        onClose={closeCart}
        onChangeQty={changeQty}
        onRemove={removeItem}
        onPlaceOrder={placeOrder}
      />
      {/* Only render a Toast when there is one. A new key (new id) makes React create a fresh Toast,
          so its 5-second timer starts again even if the same message is shown twice in a row. */}
      {toast && <Toast key={toast.id} type={toast.type} message={toast.message} onClose={closeToast} />}
    </div>
  )
}
