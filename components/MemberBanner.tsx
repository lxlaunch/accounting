'use client'

import { useState, useEffect } from 'react'

export default function MemberBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const referrer = document.referrer
    if (referrer && referrer.includes('lx-club.com')) {
      setShow(true)
    }

    // Also check URL param for testing: ?from=lx-club
    const params = new URLSearchParams(window.location.search)
    if (params.get('from') === 'lx-club') {
      setShow(true)
    }
  }, [])

  if (!show) return null

  return (
    <div className="relative z-[60] bg-copper text-white text-center py-3 px-6 text-sm font-medium shadow-lg">
      <span>
        As an LX Club member, your core accounting services are included with your membership.{' '}
        <a href="#contact" className="underline hover:no-underline font-semibold">
          Schedule your consultation &rarr;
        </a>
      </span>
      <button
        onClick={() => setShow(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white"
        aria-label="Close"
      >
        &times;
      </button>
    </div>
  )
}
