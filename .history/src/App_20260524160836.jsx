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

     import { useEffect, useRef } from 'react'

function Hero() {
  const videoRef = useRef(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true
      videoRef.current.volume = 0
    }
  }, [])

  return (
    <section className="relative h-screen overflow-hidden">

      <video
        ref={videoRef}
        src="/pain-video.mp4"
        autoPlay muted loop playsInline
        className="absolute inset-0 w-full h-full object-cover scale-110"
      />

      {/* Overlay -- 40 hai ab 65 nahi */}
      <div className="absolute inset-0 bg-black/40" />

      <div className="absolute inset-0 bg-black/35" />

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
const members = [
  { name: 'Pain',    title: 'Leader · Rinnegan',  quote: 'God of Shinobi',    color: '#8b0000' },
  { name: 'Itachi',  title: 'Uchiha · Mangekyō',  quote: 'Silent Martyr',     color: '#6b0000' },
  { name: 'Obito',   title: 'Tobi · Shadow',       quote: 'True Architect',    color: '#5a0000' },
  { name: 'Konan',   title: 'Angel · Paper',       quote: 'The Believer',      color: '#4a0000' },
  { name: 'Deidara', title: 'Bakuton · Art',       quote: 'Art is Explosion',  color: '#3a0000' },
  { name: 'Sasori',  title: 'Puppet Master',       quote: 'Eternal Art',       color: '#2a0000' },
]

function Members() {
  return (
    <section className="bg-black py-24 px-6">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-red-900 tracking-[6px] text-xs mb-3">S-RANK SHINOBI</p>
        <h2 className="text-4xl font-black text-white uppercase tracking-widest">
          The Organization
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-px max-w-4xl mx-auto bg-red-950/20">
        {members.map((m, i) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ backgroundColor: 'rgba(139,0,0,0.15)' }}
            className="bg-black p-8 text-center cursor-pointer border border-red-950/30 group transition-all duration-500"
          >
            <div
              className="w-12 h-12 rounded-full mx-auto mb-4 group-hover:scale-110 transition-transform duration-500"
              style={{ background: m.color, boxShadow: `0 0 20px ${m.color}` }}
            />
            <h3 className="text-white font-bold tracking-widest mb-1">{m.name}</h3>
            <p className="text-red-900 text-xs tracking-[3px] mb-3">{m.title}</p>
            <p className="text-gray-700 text-xs group-hover:text-gray-400 transition-colors duration-500">
              {m.quote}
            </p>
          </motion.div>
        ))}
      </div>

    </section>
  )
}