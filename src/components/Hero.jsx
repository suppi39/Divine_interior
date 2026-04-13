import { useMemo, useState, useRef, useEffect } from 'react'
import './hero.css'
import { Pill } from './Pill.jsx'

export function Hero() {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    const onMove = (e) => {
      const rect = card.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height
      setTilt({ x: y * 10, y: -x * 10 })
    }
    const onLeave = () => {
      setTilt({ x: 0, y: 0 })
      setIsHovered(false)
    }
    const onEnter = () => setIsHovered(true)
    card.addEventListener('mousemove', onMove)
    card.addEventListener('mouseleave', onLeave)
    card.addEventListener('mouseenter', onEnter)
    return () => {
      card.removeEventListener('mousemove', onMove)
      card.removeEventListener('mouseleave', onLeave)
      card.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  const heroImageUrl = '/assets/gallery/hero-card-new.jpg'
  const fallback = '/assets/logo.svg'
  const [heroSrc, setHeroSrc] = useState(heroImageUrl)
  const heroBg = '/assets/hero-bg.jpg'
  const [videoSrc, setVideoSrc] = useState('/assets/hero-video.mp4')
  const [showVideo, setShowVideo] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (video) {
      video.play().catch(() => {
        // If video fails to play, fallback to image
        setShowVideo(false)
      })
    }
  }, [])

  return (
    <section id="home" className="hero">
      <div className="heroVideoContainer">
        <div
          className="heroVideoFallback"
          style={{
            backgroundImage: `url(${heroBg})`,
          }}
        />
        <div className="heroVideoOverlay" />
      </div>

      <div className="heroInner">
        <div className="heroLeft">
          <div className="heroPills">
            <Pill>Since 2013</Pill>
            <Pill>Residential • Commercial • Bespoke</Pill>
          </div>

          <h1 className="heroTitle">
            Design that feels <span className="accent">Divine</span>.
          </h1>
          <p className="heroSubtitle">
            Divine Space transforms everyday interiors into inspiring environments that reflect
            personality, comfort, and functionality — with craftsmanship you can trust.
          </p>

          <div className="heroCtas">
            <a className="btn btnPrimary" href="#contact">
              Get a free consultation
            </a>
            <a className="btn btnGhost" href="#offerings">
              What we Offer
            </a>
          </div>

          <div className="heroStats">
            <div className="stat">
              <div className="statValue">2013</div>
              <div className="statLabel">Founded</div>
            </div>
            <div className="stat">
              <div className="statValue">Karnataka</div>
              <div className="statLabel">Projects delivered</div>
            </div>
            <div className="stat">
              <div className="statValue">10 years</div>
              <div className="statLabel">Modular warranty</div>
            </div>
          </div>
        </div>

        <div className="heroRight" aria-hidden="true">
          <div
            ref={cardRef}
            className="heroCard"
            style={{
              transform: `perspective(1400px) rotateX(${2 + tilt.x}deg) rotateY(${-3 + tilt.y}deg) translateY(${isHovered ? -12 : 0}px) translateZ(${isHovered ? 40 : 0}px) scale(${isHovered ? 1.02 : 1})`,
            }}
          >
            <div className="heroCardTop">
              <div className="heroLogoWrap">
                <img className="heroLogo" src="/assets/logo.png" alt="Divine Space Logo" />
                <span className="logoTagline">Homes • Interiors • Exteriors</span>
              </div>
              <div className="heroBadge">Premium Interiors</div>
            </div>
            <div className="heroCardImage">
              <img
                src={heroSrc}
                alt="Divine Space Interior Design"
                loading="lazy"
                onError={(e) => {
                  if (heroSrc !== fallback) setHeroSrc(fallback)
                }}
              />
              <div className="heroCardFallback">
                <div className="fallbackGlow" />
                <div className="fallbackLines" />
              </div>
            </div>
            <div className="heroCardBottom">
              <div className="mini">
                <div className="miniTitle">End-to-end</div>
                <div className="miniText">Concept → Planning → Execution</div>
              </div>
              <div className="mini">
                <div className="miniTitle">On-time</div>
                <div className="miniText">Clear workflow & milestones</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

