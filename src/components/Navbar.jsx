import { useEffect, useMemo, useState } from 'react'
import './navbar.css'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'offerings', label: 'What We Offer' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'workflow', label: 'Workflow' },
  { id: 'warranty', label: 'Warranty & Brands' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
]

function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const items = useMemo(() => NAV_ITEMS, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="navWrap">
      <nav className="nav" aria-label="Primary">
        <button
          className="brand"
          type="button"
          onClick={() => scrollToId('home')}
          aria-label="Go to top"
        >
          <div className="brandLogoWrap">
            <img className="brandLogo" src="/assets/logo.png" alt="Divine Space Interiors" />
            <span className="logoTagline">Homes • Interiors • Exteriors</span>
          </div>
        </button>

        <div className="navDesktop">
          {items.map((item) => (
            <button
              key={item.id}
              className="navLink"
              type="button"
              onClick={() => scrollToId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          className="navBurger"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`navMobile ${open ? 'open' : ''}`} role="dialog" aria-modal="true">
        <div className="navMobilePanel">
          <div className="navMobileHeader">
            <div className="navMobileBrand">
              <div className="brandLogoWrap">
                <img className="brandLogo" src="/assets/logo.png" alt="Divine Space Interiors" />
                <span className="logoTagline">Homes • Interiors • Exteriors</span>
              </div>
            </div>
            <button className="navMobileClose" type="button" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>

          <div className="navMobileLinks">
            {items.map((item) => (
              <button
                key={item.id}
                className="navMobileLink"
                type="button"
                onClick={() => {
                  setOpen(false)
                  scrollToId(item.id)
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <button className="navBackdrop" aria-label="Close menu" onClick={() => setOpen(false)} />
      </div>
    </header>
  )
}

