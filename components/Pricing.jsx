'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Check, Star } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: 0,
    period: '/mo',
    features: [
      'Basic Assessment',
      'Weekly Insights',
      'Community Access',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Growth',
    price: 29,
    period: '/mo',
    features: [
      'Advanced AI Assessment',
      'Daily Insights',
      'Priority Support',
      'Custom Roadmap',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Pro',
    price: 79,
    period: '/mo',
    features: [
      'Everything in Growth',
      '1-on-1 Coaching',
      'API Access',
      'Team Features',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

export default function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="pricing" ref={ref} className="py-20 md:py-32 bg-mint-50/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Simple, Transparent Pricing
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={`bg-white rounded-2xl p-8 border-2 ${
                plan.popular
                  ? 'border-mint-100 shadow-mint-lg scale-105 relative'
                  : 'border-mint-50'
              } hover:shadow-mint-md transition-all`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -8 }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-mint-100 text-text-primary px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                    <Star size={14} className="fill-current" />
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-2xl font-semibold text-text-primary mb-4">
                {plan.name}
              </h3>

              <div className="mb-6">
                <span className="text-5xl font-bold text-text-primary">
                  ${plan.price}
                </span>
                <span className="text-text-secondary">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-mint-300 flex-shrink-0 mt-0.5" />
                    <span className="text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.a
                href="#"
                className={`block w-full px-6 py-4 rounded-lg font-semibold text-center transition-all ${
                  plan.popular
                    ? 'bg-mint-100 text-text-primary border-2 border-mint-400 hover:bg-mint-200 shadow-mint-sm'
                    : 'bg-white text-text-secondary border-2 border-mint-100 hover:bg-mint-50'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {plan.cta}
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

