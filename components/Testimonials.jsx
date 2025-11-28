'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Quote } from 'lucide-react'

const testimonials = [
  {
    quote: 'Mint Cream AI has completely transformed how I approach my health. It feels so natural and intuitive.',
    author: 'Sarah Jenkins',
    role: 'Yoga Instructor',
  },
  {
    quote: 'The insights are incredibly accurate. It\'s like having a personal wellness coach in my pocket.',
    author: 'Michael Chen',
    role: 'Software Engineer',
  },
  {
    quote: 'I love the design! It\'s so calming to use, unlike other stressful health apps.',
    author: 'Emma Wilson',
    role: 'Designer',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="testimonials" ref={ref} className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            What Our Customers Say
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              className="bg-white rounded-2xl p-8 shadow-mint-sm border-l-4 border-mint-100 hover:shadow-mint-md transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -8 }}
            >
              <Quote className="w-10 h-10 text-mint-200 mb-4" />
              <p className="text-text-secondary italic mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div>
                <h4 className="font-semibold text-text-primary">
                  {testimonial.author}
                </h4>
                <p className="text-sm text-text-subtle">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

