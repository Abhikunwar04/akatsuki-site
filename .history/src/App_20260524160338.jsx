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