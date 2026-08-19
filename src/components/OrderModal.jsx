import { useEffect, useState } from 'react'
import PerfumeBottle from './PerfumeBottle'
import INDIAN_STATES from '../data/indianStates'
import { OWNER_WHATSAPP_NUMBER } from '../data/config'
import { useCart } from '../context/CartContext'
import './OrderModal.css'

const EMPTY_FORM = {
  name: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
}

const formatINR = (n) => `₹${n.toLocaleString('en-IN')}`

const buildWhatsAppUrl = (items, total, form) => {
  const lines = [
    ...items.map(
      ({ product, quantity }) => `Product: ${product.name} (${product.tagline}) x${quantity} - ${product.size}`
    ),
    `Total: ${formatINR(total)}`,
    ``,
    `Customer Details`,
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Email: ${form.email || '-'}`,
    ``,
    `Delivery Address:`,
    form.address,
    `${form.city}, ${form.state} - ${form.pincode}`,
  ]
  const text = encodeURIComponent(lines.join('\n'))
  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${text}`
}

const OrderModal = ({ onClose }) => {
  const { items, totalValue, clearCart } = useCart()
  const [form, setForm] = useState(EMPTY_FORM)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  const updateDigits = (field, maxLen) => (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, maxLen)
    setForm((f) => ({ ...f, [field]: digits }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const url = buildWhatsAppUrl(items, totalValue, form)
    window.open(url, '_blank', 'noopener,noreferrer')
    clearCart()
    onClose()
  }

  return (
    <div className="ordermodal__backdrop" onMouseDown={onClose}>
      <div className="ordermodal" onMouseDown={(e) => e.stopPropagation()}>
        <button className="ordermodal__close" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <span className="eyebrow">Checkout via WhatsApp</span>
        <h3 className="ordermodal__title">Your Order</h3>

        <ul className="ordermodal__items">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="ordermodal__itemrow">
              <div className="ordermodal__bottle">
                <PerfumeBottle
                  liquidColor={product.liquidColor}
                  liquidColorDeep={product.liquidColorDeep}
                  capColor={product.capColor}
                  name={product.name.toUpperCase()}
                  withShadow={false}
                />
              </div>
              <div className="ordermodal__itemInfo">
                <span className="ordermodal__itemName">{product.name}</span>
                <span className="ordermodal__itemMeta">
                  {product.size} &middot; Qty {quantity}
                </span>
              </div>
              <span className="ordermodal__itemPrice">{formatINR(product.priceValue * quantity)}</span>
            </li>
          ))}
        </ul>

        <div className="ordermodal__total">
          <span>Total</span>
          <strong>{formatINR(totalValue)}</strong>
        </div>

        <form className="ordermodal__form" onSubmit={onSubmit}>
          <div className="ordermodal__row">
            <label>
              Full Name *
              <input type="text" required value={form.name} onChange={update('name')} placeholder="Your name" />
            </label>
            <label>
              Phone *
              <input
                type="tel"
                inputMode="numeric"
                required
                pattern="[0-9]{10,13}"
                maxLength={13}
                title="Mobile number, digits only"
                value={form.phone}
                onChange={updateDigits('phone', 13)}
                placeholder="98765 43210"
              />
            </label>
          </div>

          <label className="ordermodal__full">
            Email (optional)
            <input type="email" value={form.email} onChange={update('email')} placeholder="you@email.com" />
          </label>

          <label className="ordermodal__full">
            Address *
            <textarea
              required
              rows={2}
              value={form.address}
              onChange={update('address')}
              placeholder="House no., street, locality"
            />
          </label>

          <div className="ordermodal__row ordermodal__row--three">
            <label>
              City *
              <input type="text" required value={form.city} onChange={update('city')} placeholder="City" />
            </label>
            <label>
              State *
              <select required value={form.state} onChange={update('state')}>
                <option value="" disabled>
                  Select
                </option>
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Pincode *
              <input
                type="text"
                inputMode="numeric"
                required
                pattern="[0-9]{6}"
                maxLength={6}
                title="6-digit PIN code"
                value={form.pincode}
                onChange={updateDigits('pincode', 6)}
                placeholder="141001"
              />
            </label>
          </div>

          <button type="submit" className="ordermodal__submit">
            Continue on WhatsApp
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-1 1.1-.2.2-.4.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5C10 9 9.4 7.6 9.2 7c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.1s1 2.5 1.1 2.6c.1.2 1.9 3 4.7 4.1.7.3 1.2.4 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.2-.3-.2-.5-.3Z" />
              <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.6-1.3A9 9 0 1 0 12 3Zm0 16.4a7.4 7.4 0 0 1-3.8-1l-.3-.2-2.7.8.8-2.6-.2-.3A7.4 7.4 0 1 1 12 19.4Z" />
            </svg>
          </button>
          <p className="ordermodal__note">
            You&apos;ll be taken to WhatsApp with your order pre-filled &mdash; just hit send.
          </p>
        </form>
      </div>
    </div>
  )
}

export default OrderModal
