// Danly Dela Cruz, danlydelacruz@gmail.com
// Sticky bar on the Order page: a dropdown to pick the menu + tabs to pick a category.
// State lives in the parent (Order.jsx); this component only receives values and callbacks (lifting state up).
import { useEffect, useRef, useState } from 'react'
import Button from './Button.jsx'

export default function MenuSwitcher({ menus, menuKey, onMenuChange, activeTab, onTabChange }) {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)
  const menu = menus[menuKey]

  // Close the dropdown when the user clicks anywhere outside of it
  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div className="sticky top-0 z-[1020] border-y border-[#dee2e6] bg-brown py-4">
      <div className="container-bs flex flex-wrap items-center gap-4">
        <div className="relative" ref={dropdownRef}>
          <Button
            active={dropdownOpen}
            aria-expanded={dropdownOpen}
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="after:ml-[0.255em] after:inline-block after:align-[0.255em] after:border-x-[0.3em] after:border-t-[0.3em] after:border-x-transparent after:content-['']"
          >
            {menu.title}
          </Button>

          {dropdownOpen && (
            <ul className="absolute top-full left-0 z-10 mt-0.5 min-w-40 rounded-md border border-black/15 bg-white py-2 text-[#212529] shadow-lg">
              {Object.entries(menus).map(([key, m]) => (
                <li key={key}>
                  <button
                    type="button"
                    className="block w-full cursor-pointer px-4 py-1 text-left whitespace-nowrap hover:bg-[#e9ecef]"
                    onClick={() => {
                      onMenuChange(key)
                      setDropdownOpen(false)
                    }}
                  >
                    {m.title}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="hidden w-px self-stretch bg-cream opacity-25 md:block" />

        <ul className="flex flex-wrap gap-2">
          {menu.tabs.map((tab) => (
            <li key={tab}>
              <button
                type="button"
                onClick={() => onTabChange(tab)}
                className={`block cursor-pointer rounded-md px-4 py-2 transition-colors ${
                  tab === activeTab ? 'bg-cream text-brown' : 'text-cream hover:text-white'
                }`}
              >
                {tab}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
