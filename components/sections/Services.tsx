'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const services = [
    {
      title: 'Certified Accounting',
      description: 'Complete bookkeeping and certified accounting for LDA and Unipessoal companies. Monthly reporting, financial statements, and annual accounts — all fully compliant with Portuguese regulations.',
      details: ['Monthly bookkeeping', 'Financial statements', 'Annual accounts closure', 'Certified invoicing compliance'],
    },
    {
      title: 'Tax Strategy & Advisory',
      description: 'Personalised tax strategy definition to optimise your position. We analyse your situation and structure things to minimise your tax burden within the legal framework.',
      details: ['Tax strategy definition', 'IRS / IRC optimisation', 'IFICI & NHR regime advisory', 'Cross-border tax planning'],
    },
    {
      title: 'Payroll Processing',
      description: 'End-to-end payroll management for your employees. Salary calculations, Social Security contributions, withholding tax, and monthly submissions — all handled.',
      details: ['Salary processing', 'Social Security management', 'Withholding tax calculation', 'Employment contract compliance'],
    },
    {
      title: 'Invoice Processing',
      description: 'We manage your invoicing workflow — from issuing compliant invoices to processing supplier bills. Stay on top of your cash flow without the administrative headache.',
      details: ['Invoice issuance', 'Supplier bill processing', 'VAT compliance', 'Cash flow reporting'],
    },
    {
      title: 'Finanças & Social Security',
      description: 'Full management of your relationship with the Portuguese tax authority and Social Security. Submissions, responses, and representation — we handle all communication.',
      details: ['Tax authority submissions', 'Social Security reporting', 'Notice response & representation', 'Deadline management'],
    },
    {
      title: 'Registered Address',
      description: 'Use our professional Lisbon address as your registered company headquarters. Ideal for businesses that don\'t want to use a personal home address for official purposes.',
      details: ['Lisbon headquarters address', 'Official mail handling', 'Company registration support', 'Address change management'],
    },
  ]

  return (
    <section id="services" className="py-20 md:py-28 bg-warm-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mb-14"
        >
          <p className="text-copper text-sm font-medium tracking-wide uppercase mb-4">
            Our Services
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-navy-800 leading-tight mb-4">
            Everything your business needs in Portugal
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            A complete accounting and compliance solution designed for international
            businesses and professionals operating in Portugal.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + idx * 0.08 }}
              className="bg-white rounded-lg p-8 border border-gray-100 hover:border-copper/20 hover:shadow-lg transition-all group"
            >
              <h3 className="text-lg font-semibold text-navy-800 mb-3 group-hover:text-copper transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.details.map((detail) => (
                  <li key={detail} className="flex items-center gap-2 text-sm text-gray-400">
                    <svg className="w-4 h-4 text-copper/60 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
