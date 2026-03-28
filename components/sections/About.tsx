'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  const credentials = [
    'Certified accountants registered with the Ordem dos Contabilistas Certificados',
    'Qualified solicitors admitted in the UK, Ireland, Portugal, and Israel',
    'IRS Enrolled Agents (U.S.) for cross-border tax matters',
    'English, Portuguese, and Hebrew speaking team',
    'Based in Lisbon with a deep understanding of the local regulatory landscape',
    'Extensive experience with LDA, Unipessoal, and freelancer structures',
  ]

  return (
    <section id="about" className="py-20 md:py-28 bg-navy-800">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-copper text-sm font-medium tracking-wide uppercase mb-4">
              About Us
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-white leading-tight mb-6">
              Built for international businesses in Portugal
            </h2>
            <p className="text-white/50 leading-relaxed mb-6">
              LX Accounting was founded to solve a specific problem: international
              professionals and businesses operating in Portugal deserve an accounting
              team that understands both worlds — the Portuguese regulatory environment
              and the realities of running an international operation.
            </p>
            <p className="text-white/50 leading-relaxed">
              We combine certified Portuguese accountants with internationally-qualified
              legal and tax professionals. Every client gets a dedicated point of contact
              who knows their file, speaks their language, and proactively manages their
              compliance obligations.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-navy-700 rounded-lg p-8 md:p-10">
              <h3 className="text-lg font-semibold text-white mb-6">
                Our Credentials
              </h3>
              <ul className="space-y-4">
                {credentials.map((credential, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-copper shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="text-white/60 text-sm leading-relaxed">
                      {credential}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
