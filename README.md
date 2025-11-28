# Mint Cream AI - Landing Page

A modern, beautiful landing page for Mint Cream AI wellness platform built with Next.js 14, React Three Fiber, and Framer Motion.

## Tech Stack

### Core Framework & Libraries
- **Next.js 14.2.0** - React framework with App Router
- **React 18.3** - UI library
- **TypeScript** - Type safety (configured, using JSX files)

### 3D Graphics & Animations
- **Three.js 0.164.0** - 3D graphics library
- **@react-three/fiber 8.16.0** - React renderer for Three.js
- **@react-three/drei 9.105.0** - Useful helpers for React Three Fiber
  - Used: OrbitControls, Environment, Float, MeshDistortMaterial, Sphere, Torus, Box

### Animation Libraries
- **Framer Motion 11.0** - React animation library for smooth transitions
- **GSAP 3.12.5** - Advanced animations
- **Lenis 1.1.0** - Smooth scroll library

### Icons
- **Lucide React 0.400.0** - Main icon library
- **React Icons 5.2.0** - Additional icon pack

### Styling
- **Tailwind CSS 3.4.0** - Utility-first CSS framework
- **PostCSS 8.4.0** - CSS processing
- **Autoprefixer 10.4.0** - CSS vendor prefixing

## 3D Scene Details

The landing page features an immersive 3D hero section with:
- **Custom geometric shapes**: Distorted spheres with morphing effects, rotating torus rings
- **Lighting**: Ambient light, directional light, colored point lights
- **Materials**: MeshDistortMaterial for organic morphing, metallic/emissive materials
- **Animation**: Continuous rotation and floating effects using useFrame hook
- **Environment**: Sunset preset for realistic lighting

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.jsx          # Root layout with Lenis smooth scroll
│   ├── page.jsx            # Main landing page
│   └── globals.css         # Global styles with Tailwind
├── components/
│   ├── Navbar.jsx          # Responsive navigation
│   ├── Hero.jsx            # Hero section with 3D scene
│   ├── Hero3D.jsx          # Three.js 3D canvas component
│   ├── SocialProof.jsx     # Trust indicators
│   ├── Features.jsx        # Feature cards with animations
│   ├── HowItWorks.jsx      # Step-by-step process
│   ├── Testimonials.jsx    # Customer testimonials
│   ├── Pricing.jsx         # Pricing plans
│   ├── FAQ.jsx             # Accordion FAQ
│   ├── FinalCTA.jsx        # Call-to-action section
│   └── Footer.jsx          # Footer with links
├── package.json
├── tailwind.config.js
└── next.config.js
```

## Design Theme

**Mint Cream AI** uses a calming wellness-focused color palette:
- Primary: Mint greens (#E8FAF0, #C9F4D4, #B0EFC0, #9DE8B0, #A8E8BC)
- Text: Deep greens (#1E5A3B, #2D7A52, #4A9A6A)
- Accents: Blush pink, powder blue, butter yellow, warm beige

## Features

- ✨ Stunning 3D graphics powered by Three.js
- 🎨 Modern, calming design with mint cream theme
- 📱 Fully responsive mobile-first design
- 🎭 Smooth animations with Framer Motion
- 📜 Buttery smooth scrolling with Lenis
- ⚡ Optimized performance with Next.js 14
- 🎯 SEO-friendly with proper meta tags

## Build for Production

```bash
npm run build
npm start
```

## License

All rights reserved © 2024 Mint Cream AI

