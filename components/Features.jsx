'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Leaf, Sparkles, TrendingUp, Heart, Shield, Users } from 'lucide-react'

const features = [
  {
    icon: Leaf,
    title: 'Organic Insights',
    description: 'Our AI analyzes your data to provide natural, actionable insights that grow with you.',
    color: 'text-mint-300',
  },
  {
    icon: Sparkles,
    title: 'Smart Assessment',
    description: 'Advanced algorithms that understand the nuances of your wellness journey.',
    color: 'text-mint-200',
  },
  {
    icon: TrendingUp,
    title: 'Growth Tracking',
    description: 'Visualize your progress with beautiful, calming charts and milestones.',
    color: 'text-mint-400',
  },
  {
    icon: Heart,
    title: 'Holistic Health',
    description: 'We look at the big picture, connecting mental and physical well-being.',
    color: 'text-mint-300',
  },
  {
    icon: Shield,
    title: 'Private & Secure',
    description: 'Your data is protected with enterprise-grade security. Your peace of mind matters.',
    color: 'text-mint-200',
  },
  {
    icon: Users,
    title: 'Community Support',
    description: 'Join a thriving community of like-minded individuals on the same path.',
    color: 'text-mint-400',
  },
]

export default function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="features" ref={ref} className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Natural Growth, Powered by AI
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="bg-white border-2 border-mint-50 rounded-2xl p-8 hover:border-mint-100 hover:shadow-mint-md transition-all group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
            >
              <feature.icon
                className={`w-12 h-12 ${feature.color} mb-6 group-hover:scale-110 transition-transform`}
              />
              <h3 className="text-xl font-semibold text-text-primary mb-3">
                {feature.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

