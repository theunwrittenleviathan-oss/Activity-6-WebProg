// Danly Dela Cruz, danlydelacruz@gmail.com
// The Order page. It keeps track of the menu, cart and messages, and passes them to the smaller pieces.
import { useCallback, useState } from 'react'
import CartBar from '../components/CartBar.jsx'
import CartPanel from '../components/CartPanel.jsx'
import MenuSwitcher from '../components/MenuSwitcher.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Toast from '../components/Toast.jsx'
import { menus, products } from '../data/menu.js'

export default function Order() {
  // What's picked, what's in the cart, and what's showing
  const [menuKey, setMenuKey] = useState('cakes')
  const [activeTab, setActiveTab] = useState(menus.cakes.tabs[0])
  const [cart, setCart] = useState([]) // what's in the cart
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(null) // the message to show, or nothing

  const closeToast = useCallback(() => setToast(null), [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  // Worked out fresh every time, so it's always up to date
  const visibleProducts = products.filter((p) => p.tab === activeTab) // only the products in this tab
  const cartItems = cart.map((c) => ({ ...products.find((p) => p.id === c.id), qty: c.qty }))
  const count = cartItems.reduce((sum, item) => sum + item.qty, 0)
  const total = cartItems.reduce((sum, item) => sum + item.qty * item.price, 0)

  // What happens when you click things
  function chooseMenu(key) {
    setMenuKey(key)
    setActiveTab(menus[key].tabs[0]) // open the first tab of the new menu
  }

  // Adds 1 more, or puts it in the cart for the first time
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

  function removeItem(id) {
    setCart((prev) => prev.filter((c) => c.id !== id))
  }

  // Empty cart shows a warning, otherwise the order goes through
  function placeOrder() {
    if (cart.length === 0) {
      setToast({ id: Date.now(), type: 'warning', message: 'Your cart is empty.' })
      return
    }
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
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={addToCart} />
          ))}
        </div>
      </div>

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
      {toast && <Toast key={toast.id} type={toast.type} message={toast.message} onClose={closeToast} />}
    </div>
  )
}
