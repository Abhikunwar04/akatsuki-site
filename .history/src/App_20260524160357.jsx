import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Lenis from '@studio-freight/lenis'
import './index.css'

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.6 })
    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return (
    <div className="bg-black min-h-screen">
      <Hero />
      <Members />
    </div>
  )
}
function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">

      <video
        src="/pain-video.mp4"
        autoPlay muted loop playsInline
        className="absolute inset-0 w-full h-full object-cover scale-110"
      />

      <div className="absolute inset-0 bg-black/65" />

      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-black to-transparent" />

      <div
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(139,0,0,0.03) 2px, rgba(139,0,0,0.03) 4px)'
        }}
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-red-800 tracking-[8px] text-xs mb-6 uppercase"
        >
          S — Rank Criminal Organization
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="text-5xl md:text-7xl font-black text-white leading-tight mb-6 uppercase"
          style={{ textShadow: '0 0 60px rgba(139,0,0,0.8)' }}
        >
          Pain Is The<br />Only Truth
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-gray-500 tracking-[4px] text-xs max-w-md"
        >
          Those who do not know pain cannot know true peace
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-12"
        >
          <button className="border border-red-900 text-red-500 px-10 py-3 text-xs tracking-[6px] uppercase hover:bg-red-900 hover:text-white transition-all duration-500">
            Enter The Organization
          </button>
        </motion.div>

      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-red-900 text-xs tracking-[4px]"
      >
        ↓ SCROLL
      </motion.div>

    </section>
  )
}