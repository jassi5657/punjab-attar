import './Marquee.css'

const WORDS = ['Oud', 'Rose', 'Sandalwood', 'Saffron', 'Musk', 'Kewra', 'Amber', 'Vetiver']

const Marquee = () => {
  const items = [...WORDS, ...WORDS]

  return (
    <div className="marquee">
      <div className="marquee__track">
        {items.map((w, i) => (
          <span className="marquee__item" key={i}>
            {w}
            <i />
          </span>
        ))}
      </div>
    </div>
  )
}

export default Marquee
