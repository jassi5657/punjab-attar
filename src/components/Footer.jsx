import Reveal from './Reveal'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <Reveal as="div" className="footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">
            PUNJAB <span>ATTAR</span>
          </span>
          <p>Traditional attar &amp; oud, distilled in small batches.</p>
        </div>

        <div className="footer__col">
          <h4>Shop</h4>
          <a href="#collection">Collection</a>
          <a href="#notes">Notes</a>
          <a href="#story">Our Story</a>
        </div>

        <div className="footer__col">
          <h4>Support</h4>
          <a href="#contact">Contact</a>
          <a href="#contact">Shipping</a>
          <a href="#contact">Returns</a>
        </div>

        <div className="footer__col">
          <h4>Follow</h4>
          <a href="#top">Instagram</a>
          <a href="#top">Pinterest</a>
          <a href="#top">TikTok</a>
        </div>
      </Reveal>

      <div className="footer__bottom">
        <span>&copy; {new Date().getFullYear()} Punjab Attar. All rights reserved.</span>
      </div>
    </footer>
  )
}

export default Footer
