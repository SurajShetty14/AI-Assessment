'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function SocialProof() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const logos = ['WellnessCo', 'NaturePath', 'GreenLife', 'PureMind', 'Vitality']

  return (
    <section
      ref={ref}
      className="py-16 bg-mint-50/30 border-y border-mint-100"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <motion.p
          className="text-text-secondary font-semibold mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Trusted by 10,000+ Wellness Enthusiasts
        </motion.p>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-70">
          {logos.map((logo, index) => (
            <motion.span
              key={logo}
              className="text-text-subtle font-bold text-xl md:text-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 0.7, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ opacity: 1, scale: 1.1 }}
            >
              {logo}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}

