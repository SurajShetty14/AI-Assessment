# Quick Start Guide - Mint Cream AI Landing Page

## 🚀 Getting Started

Your Next.js project with stunning 3D graphics is ready!

### 1. Start the Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### 2. Build for Production

```bash
npm run build
npm start
```

## 🎨 What's Included

### ✨ Amazing 3D Hero Section
- **Interactive 3D Scene** with morphing spheres and rotating torus
- **Auto-rotating camera** controlled by OrbitControls
- **Beautiful lighting** with sunset environment preset
- **Floating animated elements** with colorful glowing cubes

### 🎭 Smooth Animations
- **Framer Motion** animations on scroll
- **Lenis smooth scrolling** for buttery transitions
- **Interactive hover effects** throughout the page

### 📱 Responsive Design
- Mobile-first design approach
- Fully responsive navigation with mobile menu
- Optimized for all screen sizes

### 🎯 Complete Sections
1. **Hero** - 3D scene with main CTA
2. **Social Proof** - Trust indicators
3. **Features** - 6 feature cards with icons
4. **How It Works** - 3-step process
5. **Testimonials** - Customer reviews
6. **Pricing** - 3 pricing tiers
7. **FAQ** - Accordion-style questions
8. **Final CTA** - Conversion section
9. **Footer** - Site navigation

## 🎨 Color Palette (Mint Cream Theme)

```css
Mint Green: #E8FAF0, #C9F4D4, #B0EFC0, #9DE8B0, #A8E8BC
Text Colors: #1E5A3B, #2D7A52, #4A9A6A
Accents: #FFE5EC (blush), #D4E4F7 (powder blue)
```

## 📦 Tech Stack Details

- **Next.js 14.2.0** with App Router
- **React 18.3** with JSX
- **Three.js 0.164.0** for 3D graphics
- **React Three Fiber 8.16.0** - React renderer for Three.js
- **React Three Drei 9.105.0** - 3D helpers
- **Framer Motion 11.0** - Animations
- **Lenis 1.1.0** - Smooth scrolling
- **Tailwind CSS 3.4.0** - Styling
- **Lucide React** - Icons

## 🛠️ Customization

### Change Colors
Edit `tailwind.config.js` to modify the color scheme:

```javascript
colors: {
  mint: {
    50: '#E8FAF0',
    100: '#C9F4D4',
    // ... your colors
  }
}
```

### Modify 3D Scene
Edit `components/Hero3D.jsx` to:
- Change shapes and geometries
- Adjust materials and colors
- Modify animations and rotations
- Change lighting setup

### Update Content
All section content is in individual component files in `components/`:
- `Hero.jsx` - Main hero content
- `Features.jsx` - Feature cards
- `Pricing.jsx` - Pricing plans
- etc.

## 🐛 Troubleshooting

### "Module not found" errors
Run `npm install` again to ensure all dependencies are installed.

### 3D scene not rendering
Make sure Three.js and React Three Fiber are properly installed:
```bash
npm install three @react-three/fiber @react-three/drei
```

### Blank page on first load
This is normal - Next.js is compiling. Wait a few seconds and refresh.

## 📝 Notes

- The 3D scene uses dynamic imports (`ssr: false`) to prevent server-side rendering issues
- Lenis smooth scroll is initialized in the root layout
- All animations use `useInView` hook for performance optimization
- Mobile menu automatically closes when clicking navigation links

## 🎉 You're All Set!

Your modern, beautiful landing page is ready. Start the dev server with `npm run dev` and open [http://localhost:3000](http://localhost:3000) to see your work!

Happy coding! ✨

