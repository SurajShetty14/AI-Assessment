'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

export default function FinalCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-20 md:py-32 bg-mint-100 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-mint-200 rounded-full blur-3xl opacity-50" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-powder rounded-full blur-3xl opacity-50" />
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-text-primary mb-10 max-w-2xl mx-auto">
            Join 10,000+ happy customers and transform your wellness journey today.
          </p>

          <motion.a
            href="#"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-text-primary font-bold rounded-lg shadow-mint-lg hover:shadow-mint-md transition-all text-lg border-2 border-mint-400"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Free Trial
            <ArrowRight className="w-5 h-5" />
          </motion.a>

          <p className="mt-6 text-sm text-text-secondary">
            No credit card required • Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  )
}

