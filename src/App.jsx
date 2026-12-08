// Danly Dela Cruz, danlydelacruz@gmail.com
// The list of pages and their web addresses.
import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Order from './pages/Order.jsx'
import Reservation from './pages/Reservation.jsx'

export default function App() {
  return (
    <Routes>
      {/* Every page gets the navbar and footer from Layout */}
      <Route element={<Layout />}>
        {/* The home page */}
        <Route index element={<Home />} />
        <Route path="reservation" element={<Reservation />} />
        <Route path="order" element={<Order />} />
        {/* Any wrong address goes here */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
