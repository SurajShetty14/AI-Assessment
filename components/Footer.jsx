'use client'

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

const footerLinks = {
  Product: ['Features', 'Pricing', 'Enterprise'],
  Company: ['About Us', 'Careers', 'Blog'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
}

export default function Footer() {
  return (
    <footer className="bg-text-primary text-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.a
              href="#"
              className="flex items-center space-x-2 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles className="w-6 h-6 text-mint-200" />
              <span className="text-2xl font-bold">Mint Cream AI</span>
            </motion.a>
            <p className="text-mint-200 max-w-xs leading-relaxed">
              Empowering your wellness journey with natural intelligence.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="text-mint-100 hover:text-mint-200 transition-colors opacity-80 hover:opacity-100"
                      whileHover={{ x: 4 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-mint-200 text-sm">
            © 2024 Mint Cream AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

