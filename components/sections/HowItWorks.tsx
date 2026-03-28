'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function HowItWorks() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  const steps = [
    {
      step: '01',
      title: 'Book a Free Consultation',
      description: 'Tell us about your business, your situation in Portugal, and what you need. We\'ll assess your requirements and recommend the right setup.',
    },
    {
      step: '02',
      title: 'We Set Everything Up',
      description: 'From onboarding your company to defining your tax strategy, we handle the setup. You\'ll have a dedicated accountant who knows your file inside out.',
    },
    {
      step: '03',
      title: 'We Handle the Rest',
      description: 'Monthly accounting, tax filings, payroll, Finanças — it\'s all taken care of. You get regular updates and can reach your accountant whenever you need.',
    },
  ]

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-copper text-sm font-medium tracking-wide uppercase mb-4">
            How It Works
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-navy-800 leading-tight">
            Getting started is straightforward
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + idx * 0.15 }}
              className="relative text-center"
            >
              <div className="text-5xl font-serif font-bold text-copper/15 mb-4">
                {item.step}
              </div>
              <h3 className="text-lg font-semibold text-navy-800 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {item.description}
              </p>

              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(100%_-_1rem)] w-[calc(100%_-_2rem)] h-[1px] bg-gradient-to-r from-copper/20 to-copper/5" />
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-14"
        >
          <a
            href="#contact"
            className="inline-block px-8 py-3.5 bg-copper text-white text-sm font-medium rounded hover:bg-copper-dark transition-all"
          >
            Book Your Free Consultation
          </a>
        </motion.div>
      </div>
    </section>
  )
}
