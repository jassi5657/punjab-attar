import { useEffect } from 'react'
import { useCart } from '../context/CartContext'
import PerfumeBottle from './PerfumeBottle'
import './CartDrawer.css'

const formatINR = (n) => `₹${n.toLocaleString('en-IN')}`

const CartDrawer = ({ onCheckout }) => {
  const { items, isOpen, closeCart, removeFromCart, updateQuantity, totalCount, totalValue } = useCart()

  useEffect(() => {
    if (!isOpen) return undefined
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') closeCart()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, closeCart])

  if (!isOpen) return null

  return (
    <div className="cartdrawer__backdrop" onMouseDown={closeCart}>
      <aside className="cartdrawer" onMouseDown={(e) => e.stopPropagation()}>
        <div className="cartdrawer__head">
          <h3>Your Bag {totalCount > 0 && `(${totalCount})`}</h3>
          <button className="cartdrawer__close" aria-label="Close bag" onClick={closeCart}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cartdrawer__empty">
            <p>Your bag is empty.</p>
            <span>Add an attar from the collection to begin your order.</span>
          </div>
        ) : (
          <>
            <ul className="cartdrawer__list">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="cartdrawer__item">
                  <div className="cartdrawer__bottle">
                    <PerfumeBottle
                      liquidColor={product.liquidColor}
                      liquidColorDeep={product.liquidColorDeep}
                      capColor={product.capColor}
                      name={product.name.toUpperCase()}
                      withShadow={false}
                    />
                  </div>
                  <div className="cartdrawer__info">
                    <div className="cartdrawer__row">
                      <h4>{product.name}</h4>
                      <button
                        className="cartdrawer__remove"
                        aria-label={`Remove ${product.name}`}
                        onClick={() => removeFromCart(product.id)}
                      >
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                      </button>
                    </div>
                    <span className="cartdrawer__size">{product.size}</span>
                    <div className="cartdrawer__row">
                      <div className="cartdrawer__qty">
                        <button onClick={() => updateQuantity(product.id, quantity - 1)} aria-label="Decrease quantity">
                          −
                        </button>
                        <span>{quantity}</span>
                        <button onClick={() => updateQuantity(product.id, quantity + 1)} aria-label="Increase quantity">
                          +
                        </button>
                      </div>
                      <span className="cartdrawer__price">{formatINR(product.priceValue * quantity)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cartdrawer__foot">
              <div className="cartdrawer__total">
                <span>Subtotal</span>
                <strong>{formatINR(totalValue)}</strong>
              </div>
              <button className="cartdrawer__checkout" onClick={onCheckout}>
                Checkout
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
