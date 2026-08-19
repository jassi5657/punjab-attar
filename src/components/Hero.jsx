import { useEffect, useRef } from 'react'
import heroBottle from '../assets/hero-bottle-cutout.png'
import './Hero.css'

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

const Hero = () => {
  const wrapRef = useRef(null)
  const tiltRef = useRef(null)
  const spinRef = useRef(null)
  const shadowRef = useRef(null)
  const blob1Ref = useRef(null)
  const blob2Ref = useRef(null)
  const headRef = useRef(null)
  const subRef = useRef(null)
  const cueRef = useRef(null)

  useEffect(() => {
    const AUTO_SPIN_MS = 650
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

    let ticking = false
    let mouseX = 0
    let mouseY = 0
    let currentProgress = 0
    let playing = false
    let rafId = null
    let touchStartY = null

    const applyProgress = (progress) => {
      currentProgress = progress
      const rotation = progress * 360

      if (spinRef.current) {
        spinRef.current.style.transform = `rotateY(${rotation}deg)`
      }
      if (tiltRef.current) {
        const tiltX = mouseY * 8
        const tiltY = mouseX * 10
        tiltRef.current.style.transform =
          `translateY(${progress * -30}px) scale(${1 - progress * 0.08}) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`
      }
      if (shadowRef.current) {
        const squish = Math.abs(Math.cos((rotation * Math.PI) / 180))
        shadowRef.current.style.transform = `translateX(-50%) scaleX(${0.5 + squish * 0.5})`
        shadowRef.current.style.opacity = String(0.5 - progress * 0.3)
      }
      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translate3d(${progress * -60}px, ${progress * 90}px, 0) rotate(${progress * 40}deg)`
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translate3d(${progress * 70}px, ${progress * -70}px, 0) rotate(${progress * -30}deg)`
      }
      if (headRef.current) {
        headRef.current.style.transform = `translateY(${progress * -70}px)`
        headRef.current.style.opacity = String(clamp(1 - progress * 2.4, 0, 1))
      }
      if (subRef.current) {
        subRef.current.style.transform = `translateY(${progress * -40}px)`
        subRef.current.style.opacity = String(clamp(1 - progress * 3, 0, 1))
      }
      if (cueRef.current) {
        cueRef.current.style.opacity = String(clamp(1 - progress * 6, 0, 1))
      }
    }

    const render = () => {
      ticking = false
      const el = wrapRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollDistance = rect.height - window.innerHeight
      const progress = clamp(-rect.top / Math.max(scrollDistance, 1), 0, 1)
      applyProgress(progress)
    }

    const onScroll = () => {
      if (playing) return
      if (!ticking) {
        ticking = true
        requestAnimationFrame(render)
      }
    }

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1
      mouseY = (e.clientY / window.innerHeight) * 2 - 1
      if (!playing) onScroll()
    }

    const heroIsPinned = () => {
      const el = wrapRef.current
      if (!el) return false
      const rect = el.getBoundingClientRect()
      return rect.top <= 10 && rect.bottom > window.innerHeight
    }

    const runTo = (target, onDone) => {
      if (playing) return
      playing = true
      const startProgress = currentProgress
      const startTime = performance.now()

      const step = (now) => {
        const t = Math.min(1, (now - startTime) / AUTO_SPIN_MS)
        applyProgress(startProgress + (target - startProgress) * easeInOutCubic(t))
        if (t < 1) {
          rafId = requestAnimationFrame(step)
        } else {
          playing = false
          onDone?.()
        }
      }
      rafId = requestAnimationFrame(step)
    }

    const playForward = () => {
      runTo(1, () => {
        const next = document.querySelector('.marquee')
        if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }

    const playBackward = () => {
      runTo(0, () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      })
    }

    const onWheel = (e) => {
      if (prefersReduced) return
      if (playing) {
        e.preventDefault()
        return
      }
      if (!heroIsPinned()) return
      if (e.deltaY > 0 && currentProgress < 0.999) {
        e.preventDefault()
        playForward()
      } else if (e.deltaY < 0 && currentProgress > 0.001) {
        e.preventDefault()
        playBackward()
      }
    }

    const onTouchStart = (e) => {
      touchStartY = e.touches[0]?.clientY ?? null
    }

    const onTouchMove = (e) => {
      if (prefersReduced) return
      if (playing) {
        e.preventDefault()
        return
      }
      if (!heroIsPinned() || touchStartY == null) return
      const dy = touchStartY - (e.touches[0]?.clientY ?? touchStartY)
      if (dy > 5 && currentProgress < 0.999) {
        e.preventDefault()
        playForward()
      } else if (dy < -5 && currentProgress > 0.001) {
        e.preventDefault()
        playBackward()
      }
    }

    render()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [])

  return (
    <section className="hero" ref={wrapRef}>
      <div className="hero__sticky">
        <div className="hero__bg">
          <div className="hero__blob hero__blob--gold" ref={blob1Ref} />
          <div className="hero__blob hero__blob--violet" ref={blob2Ref} />
          <div className="hero__grain" />
          <div className="hero__sparkles">
            {Array.from({ length: 18 }).map((_, i) => (
              <span key={i} className="hero__spark" style={{ '--i': i }} />
            ))}
          </div>
        </div>

        <div className="hero__copy hero__copy--top" ref={headRef}>
          <span className="eyebrow">Punjab Attar</span>
          <h1>
            Shahi <em>Oudh</em>
          </h1>
        </div>

        <div className="hero__stage">
          <div className="hero__tilt" ref={tiltRef}>
            <div className="hero__spin" ref={spinRef}>
              <img src={heroBottle} alt="Shahi Oudh attar bottle" className="hero__bottle-img" />
            </div>
            <div className="hero__shadow" ref={shadowRef} />
          </div>
        </div>

        <div className="hero__copy hero__copy--bottom" ref={subRef}>
          <p>
            An attar that turns with you. Scroll to reveal every facet of the bottle
            &mdash; hand-blown glass, brass detailing, and oud hand-distilled the
            traditional Punjab way.
          </p>
        </div>

        <div className="hero__cue" ref={cueRef}>
          <span>Scroll to unfold</span>
          <div className="hero__cue-line" />
        </div>
      </div>
    </section>
  )
}

export default Hero
