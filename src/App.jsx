import { useState } from 'react'
import { CartProvider, useCart } from './context/CartContext'
import ScrollFX from './components/ScrollFX'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import ProductCarousel from './components/ProductCarousel'
import Story from './components/Story'
import Notes from './components/Notes'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import OrderModal from './components/OrderModal'

const AppContent = () => {
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const { closeCart } = useCart()

  const handleCheckout = () => {
    closeCart()
    setCheckoutOpen(true)
  }

  return (
    <div id="top">
      <ScrollFX />
      <Navbar />
      <Hero />
      <Marquee />
      <ProductCarousel />
      <Story />
      <Notes />
      <Newsletter />
      <Footer />
      <CartDrawer onCheckout={handleCheckout} />
      {checkoutOpen && <OrderModal onClose={() => setCheckoutOpen(false)} />}
    </div>
  )
}

const App = () => (
  <CartProvider>
    <AppContent />
  </CartProvider>
)

export default App
