// Danly Dela Cruz, danlydelacruz@gmail.com
// App: defines the routes. Layout (Navbar + Footer) wraps every page through <Outlet />.
import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Order from './pages/Order.jsx'
import Reservation from './pages/Reservation.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="reservation" element={<Reservation />} />
        <Route path="order" element={<Order />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
