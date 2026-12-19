import {Toaster} from 'react-hot-toast'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import AppLayout from './pages/AppLayout'

import Products from './pages/Products'
import ProductPage from './pages/ProductPage'
import Home from './pages/Home'
import SearchResult from './pages/SearchResult'
import FlashDeals from './pages/FlashDeals'
import Checkout from './pages/Checkout'
import MyOrders from './pages/MyOrders'
import OrderTraking from './pages/OrderTraking'
import Addresses from './pages/Addresses'
import ProdestedRoute from './components/ProdestedRoute'

const App = () => {
  return (
    <>
    <Toaster position='top-right' toastOptions={{duration: 3000, style:{ 
      background: "#1b3022", color: "#fff", borderRadius: "12px" , fontSize: "14px"
    }}}/>

    <Routes>
      {/* Auth pages - vo NavBar/Footer */}
      <Route path='/login' element={<Login />}/>

      {/* {Main pages fron - with NavBar/Footer} */}
      <Route path='/' element={<AppLayout />}>
          <Route index  element={<Home />}/>
          <Route path='products' element={<Products />}/>
          {/* t will display diffrent product bassed on diffrent id */}
          <Route path='products/:id' element={<ProductPage />}/>
          <Route path='search' element={<SearchResult />}/>
          <Route path='deals' element={<FlashDeals />}/>
          {/* {upper ke routes will be checkout for login user} */}
          <Route element={<ProdestedRoute/>}>
            <Route path='checkout' element={<Checkout />}/>
            <Route path='orders' element={<MyOrders />}/>
            <Route path='orders/:id' element={<OrderTraking />}/>
            <Route path='addresses' element={<Addresses />}/>

          </Route>
      </Route>


    </Routes>
    </>
  )
}

export default App