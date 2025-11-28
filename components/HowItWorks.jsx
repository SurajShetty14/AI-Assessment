'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { UserPlus, ClipboardCheck, Rocket } from 'lucide-react'

const steps = [
  {
    number: 1,
    icon: UserPlus,
    title: 'Create Profile',
    description: 'Sign up in seconds and tell us about your wellness goals.',
  },
  {
    number: 2,
    icon: ClipboardCheck,
    title: 'Take Assessment',
    description: 'Complete our AI-powered assessment to establish your baseline.',
  },
  {
    number: 3,
    icon: Rocket,
    title: 'Get Plan',
    description: 'Receive your personalized growth plan and start your journey.',
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="how-it-works" ref={ref} className="py-20 md:py-32 bg-mint-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Getting Started is Easy
          </h2>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting lines for desktop */}
            <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 bg-mint-200 -z-10" />

            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="text-center relative"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <motion.div
                  className="w-32 h-32 mx-auto mb-6 bg-mint-100 rounded-full flex items-center justify-center border-4 border-white shadow-mint-md relative z-10"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <step.icon className="w-12 h-12 text-text-primary" />
                </motion.div>
                <h3 className="text-2xl font-semibold text-text-primary mb-3">
                  {step.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

