import Reveal from './Reveal'
import useParallax from '../hooks/useParallax'
import './Notes.css'

const LAYERS = [
  {
    tier: 'Top Note',
    title: 'The First Impression',
    desc: 'Bright saffron and spice that greet the skin in the first ten minutes.',
    items: ['Saffron', 'Cardamom', 'Kewra'],
    icon: (
      <path d="M12 2v20M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    ),
  },
  {
    tier: 'Heart Note',
    title: 'The Character',
    desc: 'Rose and floral facets that emerge once the top notes settle.',
    items: ['Rose', 'Jasmine', 'Henna Flower'],
    icon: (
      <path
        d="M12 21s-7-4.35-9.5-8.7C.5 8.4 3 5 6.5 5c2 0 3.5 1.2 5.5 3.6C14 5.2 15.5 4 17.5 4 21 4 23.5 8.4 21.5 12.3 19 16.65 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="none"
        strokeLinejoin="round"
      />
    ),
  },
  {
    tier: 'Base Note',
    title: 'The Memory',
    desc: 'Warm oud and sandalwood that linger for hours after the rest fades.',
    items: ['Oud', 'Sandalwood', 'Musk'],
    icon: (
      <path
        d="M12 3c3 3.5 6 7.2 6 10.8A6 6 0 1 1 6 13.8C6 10.2 9 6.5 12 3Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="none"
        strokeLinejoin="round"
      />
    ),
  },
]

const Notes = () => {
  const blobRef = useParallax(-0.1)

  return (
    <section className="notes section-pad" id="notes">
      <div className="notes__blob" ref={blobRef} />
      <Reveal className="notes__head">
        <span className="eyebrow">The Attar Pyramid</span>
        <h2>Built in three layers</h2>
      </Reveal>

      <div className="notes__grid">
        {LAYERS.map((layer, i) => (
          <Reveal
            as="article"
            key={layer.tier}
            delay={i + 1}
            dir={i === 0 ? 'left' : i === 2 ? 'right' : 'up'}
            className="notes__card"
          >
            <svg viewBox="0 0 24 24" width="30" height="30" className="notes__icon">
              {layer.icon}
            </svg>
            <span className="notes__tier">{layer.tier}</span>
            <h3>{layer.title}</h3>
            <p>{layer.desc}</p>
            <ul>
              {layer.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Notes
