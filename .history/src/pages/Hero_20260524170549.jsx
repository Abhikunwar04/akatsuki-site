import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Hero() {
  const videoRef = useRef(null)
  const sectionRef = useRef(null)
  const [entered, setEntered] = useState(false)

  const handleEnter = async () => {
    try {
      if (videoRef.current) {
        videoRef.current.muted = false
        videoRef.current.volume = 1

        await videoRef.current.play()
      }

      setEntered(true)
    } catch (err) {
      console.log(err)
    }
  }

useEffect(() => {
  if (!entered) return

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!videoRef.current) return

      if (entry.isIntersecting) {
        videoRef.current.play().catch(() => {})
      } else {
        videoRef.current.pause()
      }
    },
    {
      threshold: 0.6
    }
  )

  if (sectionRef.current) {
    observer.observe(sectionRef.current)
  }

  return () => observer.disconnect()
}, [entered])

  return (
    <section
  ref={sectionRef}
  className="relative h-screen overflow-hidden isolate"
>

      {/* VIDEO */}
      <video
        ref={videoRef}
        src="/pain-video.mp4"
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover scale-105 brightness-[1.15] contrast-[1.1] saturate-[1.1]"
      />

      {/* OVERLAY */}
     <div className="absolute inset-0 bg-black/25 z-10" />

      {/* RED TEXTURE */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(139,0,0,0.03) 2px, rgba(139,0,0,0.03) 4px)'
        }}
      />

      {/* HERO CONTENT */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center h-full px-6">

        <AnimatePresence mode="wait">

          {!entered ? (

            <motion.div
              key="enter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 1 }}
              className="flex flex-col items-center"
            >

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-red-800 tracking-[8px] text-xs mb-8 uppercase"
              >
                S — Rank Criminal Organization
              </motion.p>

              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 0 40px rgba(139,0,0,0.7)'
                }}
                whileTap={{ scale: 0.96 }}
                onClick={handleEnter}
                className="border border-red-900 bg-black/40 backdrop-blur-md text-red-500 px-12 py-4 text-xs tracking-[6px] uppercase hover:bg-red-900 hover:text-white transition-all duration-500"
              >
                Enter Into The Akatsuki
              </motion.button>

            </motion.div>

          ) : (

            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="flex flex-col items-center"
            >

        <motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1.2 }}
  className="relative"
>

  {/* SOFT RED GLOW */}
  <div className="absolute inset-0 blur-3xl bg-red-900/10 scale-150" />

  {/* MAIN HEADING */}
  <h1 className="relative flex flex-col items-center leading-[0.9] uppercase">

    <span
      className="
        relative
        text-5xl
        md:text-[5.5rem]
        font-black
        text-white
        tracking-[-0.06em]
        cinematic-glitch
      "
    >
      Pain
    </span>

    <span
      className="
        text-xl
        md:text-2xl
        tracking-[0.6em]
        text-red-800
        font-medium
        mt-4
      "
    >
      IS THE ONLY TRUTH
    </span>

  </h1>

</motion.div>


              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-gray-400 tracking-[4px] text-xs max-w-md"
              >
                Those who do not know pain cannot know true peace
              </motion.p>

            </motion.div>

          )}

        </AnimatePresence>

      </div>

      {/* BOTTOM FADE */}
      <div className="absolute bottom-0 w-full h-48 bg-gradient-to-t from-black via-black/80 to-transparent z-10" />

    </section>
  )
}