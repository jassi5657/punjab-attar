import { useState } from 'react'
import Reveal from './Reveal'
import './Newsletter.css'

const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSent(true)
  }

  return (
    <section className="newsletter section-pad" id="contact">
      <Reveal className="newsletter__box" dir="scale">
        <div className="newsletter__blob" />
        <span className="eyebrow">Stay in Scent</span>
        <h2>Be first to every new batch</h2>
        <p>Join the list for early access, festive drops, and 10% off your first attar.</p>

        <form onSubmit={onSubmit} className={`newsletter__form ${sent ? 'is-sent' : ''}`}>
          <input
            type="email"
            required
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">{sent ? 'Subscribed ✓' : 'Subscribe'}</button>
        </form>
      </Reveal>
    </section>
  )
}

export default Newsletter
