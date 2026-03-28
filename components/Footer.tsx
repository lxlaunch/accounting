'use client'

export default function Footer() {
  return (
    <footer className="bg-navy-800 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl font-serif font-bold text-white">
                LX<span className="text-copper">.</span>Accounting
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm">
              Certified accounting, tax advisory, and business services for
              international professionals and companies operating in Portugal.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Services', href: '#services' },
                { label: 'How It Works', href: '#how-it-works' },
                { label: 'About Us', href: '#about' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/40 text-sm hover:text-copper transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@lx-accounting.com"
                  className="text-white/40 text-sm hover:text-copper transition-colors"
                >
                  hello@lx-accounting.com
                </a>
              </li>
              <li className="text-white/40 text-sm">Lisbon, Portugal</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} LX Accounting. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Part of the{' '}
            <a
              href="https://lx-club.com"
              className="hover:text-copper transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              LX Launch
            </a>{' '}
            family
          </p>
        </div>
      </div>
    </footer>
  )
}
