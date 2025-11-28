'use client'

import './globals.css'
import { Inter } from 'next/font/google'
import { useEffect } from 'react'
import Lenis from 'lenis'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <html lang="en">
      <head>
        <title>Mint Cream AI - Grow Your Wellness Journey Naturally</title>
        <meta name="description" content="Transform your health with our AI Assessment Platform. Fresh, calming, and professional insights for your wellness journey." />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}

