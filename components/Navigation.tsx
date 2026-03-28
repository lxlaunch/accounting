'use client'

import { useState, useEffect } from 'react'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Services', href: '#services' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'About', href: '#about' },
    { label: 'FAQ', href: '#faq' },
  ]

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span className={`text-xl font-serif font-semibold tracking-tight ${isScrolled ? 'text-navy-800' : 'text-white'}`}>
              LX<span className="text-copper"> Accounting</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isScrolled
                    ? 'text-navy-700 hover:text-copper'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className={`hidden md:block px-6 py-2.5 text-sm font-medium rounded transition-all ${
              isScrolled
                ? 'bg-copper text-white hover:bg-copper-dark'
                : 'bg-white text-navy-800 hover:bg-warm-100'
            }`}
          >
            Book a Consultation
          </a>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1.5">
              <span className={`w-6 h-[2px] transition-all ${isScrolled ? 'bg-navy-800' : 'bg-white'} ${isMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`w-6 h-[2px] transition-all ${isScrolled ? 'bg-navy-800' : 'bg-white'} ${isMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`w-6 h-[2px] transition-all ${isScrolled ? 'bg-navy-800' : 'bg-white'} ${isMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </div>
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-navy-900/98 flex flex-col justify-center items-center">
          <nav className="flex flex-col items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-2xl font-serif text-white/80 hover:text-copper transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-4 px-8 py-3 bg-copper text-white font-medium rounded hover:bg-copper-dark transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Book a Consultation
            </a>
          </nav>
        </div>
      )}
    </>
  )
}
