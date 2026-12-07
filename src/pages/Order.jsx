// Danly Dela Cruz, danlydelacruz@gmail.com
// Order page (step 13): the menu dropdown and category tabs now filter the products.
// The state (current menu and tab) lives here and is passed to MenuSwitcher through props.
import { useState } from 'react'
import MenuSwitcher from '../components/MenuSwitcher.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { menus, products } from '../data/menu.js'

export default function Order() {
  const [menuKey, setMenuKey] = useState('cakes')
  const [activeTab, setActiveTab] = useState(menus.cakes.tabs[0])

  // derived data (no extra state needed)
  const visibleProducts = products.filter((p) => p.tab === activeTab) // the tab filter

  function chooseMenu(key) {
    setMenuKey(key)
    setActiveTab(menus[key].tabs[0]) // jump to the first tab of the new menu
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
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
