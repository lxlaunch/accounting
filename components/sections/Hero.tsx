'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-navy-800 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-copper/[0.05] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-copper font-medium text-sm tracking-wide uppercase mb-6"
          >
            Certified Accounting &middot; Lisbon, Portugal
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold text-white leading-[1.1] mb-6"
          >
            Your Accounting Team
            <br />
            <span className="text-copper">in Portugal</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-white/60 leading-relaxed max-w-xl mb-10"
          >
            Certified accounting, tax strategy, payroll, and compliance for
            international businesses and professionals operating in Portugal.
            We handle the complexities so you can focus on your business.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contact"
              className="px-8 py-3.5 bg-copper text-white text-sm font-medium rounded hover:bg-copper-dark transition-all"
            >
              Book a Free Consultation
            </a>
            <a
              href="#services"
              className="px-8 py-3.5 border border-white/20 text-white/80 text-sm font-medium rounded hover:border-white/40 hover:text-white transition-all"
            >
              Explore Services
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-8 mt-14 pt-8 border-t border-white/10"
          >
            <div>
              <p className="text-2xl font-serif text-copper">10+</p>
              <p className="text-sm text-white/40">Years Experience</p>
            </div>
            <div>
              <p className="text-2xl font-serif text-copper">English</p>
              <p className="text-sm text-white/40">Speaking Team</p>
            </div>
            <div>
              <p className="text-2xl font-serif text-copper">Certified</p>
              <p className="text-sm text-white/40">Portuguese Accountants</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
