import { useEffect, useRef } from 'react'
import PerfumeBottle from './PerfumeBottle'
import Reveal from './Reveal'
import './Story.css'

const STATS = [
  { value: '30+', label: 'Years of Craft' },
  { value: '48', label: 'Rare Ingredients' },
  { value: '6', label: 'Signature Attars' },
]

const Story = () => {
  const floatRef = useRef(null)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const el = floatRef.current
        ticking = false
        if (!el) return
        const rect = el.getBoundingClientRect()
        const center = rect.top + rect.height / 2 - window.innerHeight / 2
        const offset = center * -0.08
        el.style.transform = `translateY(${offset}px) rotate(${offset * 0.05}deg)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="story section-pad" id="story">
      <div className="story__grid">
        <Reveal className="story__visual" dir="left">
          <div className="story__ring" />
          <div className="story__float" ref={floatRef}>
            <PerfumeBottle
              liquidColor="#e0b25a"
              liquidColorDeep="#7a4c14"
              capColor="#e8c375"
              name="MYSORE CHANDAN"
              className="story__bottle"
            />
          </div>
        </Reveal>

        <div className="story__copy">
          <Reveal dir="right">
            <span className="eyebrow">Our Story</span>
            <h2>
              Distilled by hand, <em>worn as an heirloom</em>
            </h2>
          </Reveal>
          <Reveal delay={1} dir="right">
            <p>
              Every Punjab Attar bottle begins as raw agarwood and rare petals, steam
              distilled the traditional deg-bhapka way over slow wood fires. We work
              with third-generation attar-makers to build each blend in three
              unfolding layers &mdash; so the scent you wear at noon isn&apos;t the one
              that lingers at midnight.
            </p>
          </Reveal>

          <div className="story__stats">
            {STATS.map((s, i) => (
              <Reveal as="div" key={s.label} delay={i + 2} className="story__stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Story
