'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

export default function FAQ() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const faqs = [
    {
      question: 'Who is this service designed for?',
      answer: 'Our services are designed for international professionals, entrepreneurs, and businesses operating in Portugal — particularly those with LDA or Unipessoal companies. Whether you\'re a digital nomad, a startup founder, or managing a Portuguese subsidiary, we can help.',
    },
    {
      question: 'Do I need to have an LDA company already?',
      answer: 'No. We can help you from the very beginning — including company formation, NIF registration, and structuring your business in the most tax-efficient way. Many of our clients start with a consultation before they\'ve incorporated.',
    },
    {
      question: 'What tax regimes do you advise on?',
      answer: 'We advise on all applicable Portuguese tax regimes including the IFICI (formerly NHR) programme, standard IRS/IRC obligations, cross-border tax treaties, and specific structures for freelancers (recibos verdes). We\'ll recommend the best regime based on your specific situation.',
    },
    {
      question: 'What languages does your team speak?',
      answer: 'Our team is fluent in English and Portuguese, with additional capabilities in Hebrew. All client communication, reporting, and documentation can be provided in English.',
    },
    {
      question: 'How does pricing work?',
      answer: 'We offer monthly retainer packages tailored to your business size and complexity. Pricing depends on factors like revenue volume, number of employees, and scope of services needed. Book a free consultation and we\'ll provide a clear, personalised quote.',
    },
    {
      question: 'Can you handle cross-border tax situations?',
      answer: 'Yes. Our team includes internationally-qualified solicitors and IRS Enrolled Agents (U.S.) who specialise in cross-border tax matters. We coordinate with your advisors in other jurisdictions to ensure compliance across all relevant countries.',
    },
    {
      question: 'What happens with Finanças notices and deadlines?',
      answer: 'We proactively manage all communication with the Portuguese tax authority (Autoridade Tributária) and Social Security (Segurança Social). When notices arrive, we handle the response. When deadlines approach, we make the submissions. You never have to worry about missing something.',
    },
    {
      question: 'How do I get started?',
      answer: 'Book a free consultation using the form below. We\'ll discuss your situation, assess your needs, and provide a clear recommendation — with no obligation. Most clients are fully onboarded within two weeks of their initial consultation.',
    },
  ]

  return (
    <section id="faq" className="py-20 md:py-28 bg-warm-50">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="text-copper text-sm font-medium tracking-wide uppercase mb-4">
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-navy-800 leading-tight">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="space-y-0">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} question={faq.question} answer={faq.answer} idx={idx} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQItem({ question, answer, idx, inView }: { question: string; answer: string; idx: number; inView: boolean }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.1 + idx * 0.05 }}
      className="border-b border-gray-200"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-navy-800 font-medium pr-4 group-hover:text-copper transition-colors">
          {question}
        </span>
        <svg
          className={`w-5 h-5 text-copper shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all ${
          isOpen ? 'max-h-[500px] pb-5' : 'max-h-0'
        }`}
      >
        <p className="text-gray-500 text-sm leading-relaxed pr-10">
          {answer}
        </p>
      </div>
    </motion.div>
  )
}
