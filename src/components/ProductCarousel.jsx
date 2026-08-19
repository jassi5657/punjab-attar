import { useCallback, useEffect, useRef, useState } from 'react'
import products from '../data/products'
import ProductCard from './ProductCard'
import Reveal from './Reveal'
import useParallax from '../hooks/useParallax'
import './ProductCarousel.css'

const ProductCarousel = () => {
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)
  const hoverRef = useRef(false)
  const blobRef = useParallax(0.14)

  const scrollToIndex = useCallback((i) => {
    const track = trackRef.current
    if (!track) return
    const card = track.children[i]
    if (!card) return
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2,
      behavior: 'smooth',
    })
  }, [])

  const step = (dir) => {
    const next = (active + dir + products.length) % products.length
    setActive(next)
    scrollToIndex(next)
  }

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let ticking = false

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const center = track.scrollLeft + track.clientWidth / 2
        let closest = 0
        let min = Infinity
        Array.from(track.children).forEach((child, i) => {
          const childCenter = child.offsetLeft + child.clientWidth / 2
          const dist = Math.abs(childCenter - center)
          if (dist < min) {
            min = dist
            closest = i
          }
        })
        setActive(closest)
        ticking = false
      })
    }

    track.addEventListener('scroll', onScroll, { passive: true })
    return () => track.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      if (hoverRef.current) return
      const next = (active + 1) % products.length
      setActive(next)
      scrollToIndex(next)
    }, 4500)
    return () => clearInterval(id)
  }, [active, scrollToIndex])

  return (
    <section className="carousel section-pad" id="collection">
      <div className="carousel__blob" ref={blobRef} />
      <Reveal className="carousel__head">
        <span className="eyebrow">The Collection</span>
        <h2>Six attars, one heritage</h2>
      </Reveal>

      <div
        className="carousel__wrap"
        onMouseEnter={() => (hoverRef.current = true)}
        onMouseLeave={() => (hoverRef.current = false)}
      >
        <button className="carousel__arrow carousel__arrow--left" onClick={() => step(-1)} aria-label="Previous">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>

        <ul className="carousel__track" ref={trackRef}>
          {products.map((p, i) => (
            <ProductCard product={p} index={i} key={p.id} />
          ))}
        </ul>

        <button className="carousel__arrow carousel__arrow--right" onClick={() => step(1)} aria-label="Next">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      <div className="carousel__dots">
        {products.map((p, i) => (
          <button
            key={p.id}
            className={`carousel__dot ${i === active ? 'is-active' : ''}`}
            onClick={() => {
              setActive(i)
              scrollToIndex(i)
            }}
            aria-label={`Go to ${p.name}`}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductCarousel
