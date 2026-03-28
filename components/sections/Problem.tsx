'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Problem() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  const challenges = [
    {
      title: 'Tax Complexity',
      description: 'Portugal has its own tax framework — IRS, IRC, IVA, Social Security contributions — each with specific rules for residents, non-habitual residents, and foreign-sourced income.',
    },
    {
      title: 'Language Barriers',
      description: 'Finanças, Segurança Social, and the tax authority operate primarily in Portuguese. One misunderstood notice can lead to penalties or missed deadlines.',
    },
    {
      title: 'Regulatory Compliance',
      description: 'From certified invoicing software to annual reporting obligations, Portuguese compliance requirements are strict and constantly evolving.',
    },
  ]

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mb-14"
        >
          <p className="text-copper text-sm font-medium tracking-wide uppercase mb-4">
            The Challenge
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-navy-800 leading-tight mb-4">
            Operating in Portugal shouldn&apos;t mean drowning in paperwork
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Whether you&apos;re setting up an LDA, managing payroll, or navigating the
            tax system as an expat — the administrative burden in Portugal is real.
            You need a team that speaks both languages: yours and the tax authority&apos;s.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {challenges.map((challenge, idx) => (
            <motion.div
              key={challenge.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
              className="border border-gray-100 rounded-lg p-8 hover:border-copper/30 hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mb-5">
                <span className="text-copper font-serif font-semibold text-lg">
                  {idx + 1}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-navy-800 mb-3">
                {challenge.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {challenge.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
