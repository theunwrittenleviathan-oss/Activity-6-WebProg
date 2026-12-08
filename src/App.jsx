// Danly Dela Cruz, danlydelacruz@gmail.com
// App: defines the routes. Layout (Navbar + Footer) wraps every page through <Outlet />.
// CHANGED FROM BOOTSTRAP: index.html, reservation.html and order.html became 3 page components.
// Clicking a link now swaps the page component without reloading the browser (a single-page app).
import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Order from './pages/Order.jsx'
import Reservation from './pages/Reservation.jsx'

export default function App() {
  return (
    <Routes>
      {/* Parent route with no path = a "layout route". Its child routes render inside Layout's <Outlet /> */}
      <Route element={<Layout />}>
        {/* index = the "/" address (Home) */}
        <Route index element={<Home />} />
        <Route path="reservation" element={<Reservation />} />
        <Route path="order" element={<Order />} />
        {/* "*" matches any address that is not listed above */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
