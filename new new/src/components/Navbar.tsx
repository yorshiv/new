import { Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

const locations = [
  { label: 'Digital Marketing Agency in Tronica City', href: '/digital-marketing-agency-tronica-city' },
  { label: 'Digital Marketing Agency in Noida', href: '/digital-marketing-agency-noida' },
  { label: 'Digital Marketing Agency in Delhi', href: '/digital-marketing-agency-delhi' },
  { label: 'Justdowow Digital Marketing Agency', href: '/digital-marketing-agency-justdowow' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [locOpen, setLocOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 no-underline">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}>
              <span className="text-white font-black text-sm">JW</span>
            </div>
            <span className="text-white font-black text-xl tracking-tight">JUSTDOWOW</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-slate-300 hover:text-white text-sm font-medium transition-colors no-underline">Home</Link>
            <a href="/#services" className="text-slate-300 hover:text-white text-sm font-medium transition-colors no-underline">Services</a>
            <a href="/#portfolio" className="text-slate-300 hover:text-white text-sm font-medium transition-colors no-underline">Portfolio</a>

            {/* Locations dropdown */}
            <div className="nav-dropdown-parent relative">
              <button className="flex items-center gap-1 text-slate-300 hover:text-white text-sm font-medium transition-colors bg-transparent border-none cursor-pointer p-0">
                Locations
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </button>
              <div className="nav-dropdown">
                {locations.map(l => (
                  <Link key={l.href} to={l.href as any} className="no-underline">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>

            <a href="/#contact" className="glow-btn text-sm py-2.5 px-6 no-underline">
              <span>Get Free Consultation</span>
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <button
          className="absolute top-6 right-6 bg-transparent border-none cursor-pointer text-white"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
        <Link to="/" className="text-white text-2xl font-bold no-underline" onClick={() => setMobileOpen(false)}>Home</Link>
        <a href="/#services" className="text-white text-2xl font-bold no-underline" onClick={() => setMobileOpen(false)}>Services</a>
        <a href="/#portfolio" className="text-white text-2xl font-bold no-underline" onClick={() => setMobileOpen(false)}>Portfolio</a>

        <div>
          <button
            className="text-white text-2xl font-bold bg-transparent border-none cursor-pointer"
            onClick={() => setLocOpen(!locOpen)}
          >
            Locations ▾
          </button>
          {locOpen && (
            <div className="flex flex-col gap-3 mt-4 text-center">
              {locations.map(l => (
                <Link
                  key={l.href}
                  to={l.href as any}
                  className="text-cyan-400 text-base no-underline"
                  onClick={() => setMobileOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <a href="/#contact" className="glow-btn no-underline" onClick={() => setMobileOpen(false)}>
          <span>Get Free Consultation</span>
        </a>
      </div>
    </>
  )
}
