import { useRef, useState } from 'react'
import PerfumeBottle from './PerfumeBottle'
import useInView from '../hooks/useInView'
import { useCart } from '../context/CartContext'
import './ProductCard.css'

const SLIDE_MS = 1000
const ADDED_MS = 700

const TrolleyIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="9" cy="20" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="17" cy="20" r="1.3" fill="currentColor" stroke="none" />
    <path d="M2.5 3h2l2.2 11.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L20 7H6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ProductCard = ({ product, index }) => {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const cardRef = useRef(null)
  const { addToCart } = useCart()
  const [phase, setPhase] = useState('idle') // idle | sliding | added

  const handleMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    card.style.transform = `rotateY(${px * 16}deg) rotateX(${py * -16}deg) translateY(-6px)`
  }

  const handleLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'rotateY(0deg) rotateX(0deg) translateY(0)'
  }

  const handleAdd = () => {
    if (phase !== 'idle') return
    addToCart(product)
    setPhase('sliding')
    setTimeout(() => {
      setPhase('added')
      setTimeout(() => setPhase('idle'), ADDED_MS)
    }, SLIDE_MS)
  }

  return (
    <li
      ref={ref}
      className={`pcard ${inView ? 'in-view' : ''}`}
      style={{ transitionDelay: `${(index % 3) * 0.12}s` }}
    >
      <div className="pcard__stage" onMouseMove={handleMove} onMouseLeave={handleLeave}>
        <div className="pcard__card" ref={cardRef}>
          <div className="pcard__glow" style={{ background: product.liquidColor }} />
          <PerfumeBottle
            liquidColor={product.liquidColor}
            liquidColorDeep={product.liquidColorDeep}
            capColor={product.capColor}
            name={product.name.toUpperCase()}
            className="pcard__bottle"
          />
        </div>
      </div>

      <div className="pcard__info">
        <div className="pcard__row">
          <h3>{product.name}</h3>
          <span className="pcard__price">{product.price}</span>
        </div>
        <p className="pcard__tagline">
          {product.tagline} <span className="pcard__size">· {product.size}</span>
        </p>
        <p className="pcard__notes">{product.notes}</p>
        <button
          className={`pcard__cta ${phase === 'added' ? 'pcard__cta--added' : ''}`}
          onClick={handleAdd}
        >
          <span className={`pcard__cta-label ${phase === 'sliding' ? 'is-hidden' : ''}`}>
            {phase === 'added' ? 'Added' : 'Add to Bag'}
          </span>

          {phase === 'idle' && (
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          )}
          {phase === 'added' && (
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12l4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          {phase === 'sliding' && (
            <span className="pcard__trolley" aria-hidden="true">
              <TrolleyIcon />
            </span>
          )}
        </button>
      </div>
    </li>
  )
}

export default ProductCard
