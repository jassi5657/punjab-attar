import { useEffect, useRef } from 'react'
import './ScrollFX.css'

const ScrollFX = () => {
  const barRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    let ticking = false
    let mx = 0.5
    let my = 0.3

    const render = () => {
      ticking = false
      const doc = document.documentElement
      const scrollable = doc.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`
      }
      if (glowRef.current) {
        glowRef.current.style.setProperty('--gx', `${mx * 100}%`)
        glowRef.current.style.setProperty('--gy', `${my * 100}%`)
      }
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(render)
      }
    }

    const onMouseMove = (e) => {
      mx = e.clientX / window.innerWidth
      my = e.clientY / window.innerHeight
      onScroll()
    }

    render()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <>
      <div className="scrollfx__bar-track">
        <div className="scrollfx__bar" ref={barRef} />
      </div>
      <div className="scrollfx__glow" ref={glowRef} />
    </>
  )
}

export default ScrollFX
