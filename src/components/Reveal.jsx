import useInView from '../hooks/useInView'

const Reveal = ({ as: Tag = 'div', delay = 0, dir = 'up', className = '', children, ...rest }) => {
  const [ref, inView] = useInView({ threshold: 0.15 })
  const delayClass = delay ? `reveal-delay-${delay}` : ''
  const dirClass = dir !== 'up' ? `reveal--${dir}` : ''

  return (
    <Tag ref={ref} className={`reveal ${delayClass} ${dirClass} ${inView ? 'in-view' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export default Reveal
