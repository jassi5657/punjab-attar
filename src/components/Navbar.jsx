import { useEffect, useRef, useState } from 'react'
import { useCart } from '../context/CartContext'
import './Navbar.css'

const LINKS = [
  { href: '#collection', label: 'Collection' },
  { href: '#story', label: 'Story' },
  { href: '#notes', label: 'Notes' },
  { href: '#contact', label: 'Contact' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [bump, setBump] = useState(false)
  const lastY = useRef(0)
  const { totalCount, openCart } = useCart()
  const mounted = useRef(false)

  useEffect(() => {
    let ticking = false

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 60)
        setHidden(y > lastY.current && y > 200)
        lastY.current = y
        ticking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    setBump(true)
    const t = setTimeout(() => setBump(false), 420)
    return () => clearTimeout(t)
  }, [totalCount])

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''} ${hidden ? 'nav--hidden' : ''}`}>
      <div className="nav__inner">
        <a href="#top" className="nav__logo">
          PUNJAB <span>ATTAR</span>
        </a>

        <nav className="nav__links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            className={`nav__bag ${bump ? 'nav__bag--bump' : ''}`}
            aria-label="Open bag"
            onClick={openCart}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="9" cy="20" r="1.3" fill="currentColor" stroke="none" />
              <circle cx="17" cy="20" r="1.3" fill="currentColor" stroke="none" />
              <path d="M2.5 3h2l2.2 11.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L20 7H6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{totalCount}</span>
          </button>
          <button
            className={`nav__burger ${menuOpen ? 'is-open' : ''}`}
            aria-label="Menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`nav__mobile ${menuOpen ? 'is-open' : ''}`}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
            {l.label}
          </a>
        ))}
      </div>
    </header>
  )
}

export default Navbar
