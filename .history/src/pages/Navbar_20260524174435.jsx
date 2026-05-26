import { Player } from '@lottiefiles/react-lottie-player'
import akatsukiAnimation from '../assets/akatsuki.json'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  'Manifesto',
  'Members',
  'Philosophy',
  'Legacy'
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        style={{
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)'
        }}
        className={`
          fixed top-0 left-0 w-full z-[9999]
          transition-all duration-500
          px-4 md:px-6
          ${
            scrolled
              ? 'py-4 bg-black/55 border-b border-red-950/40 shadow-[0_10px_50px_rgba(0,0,0,0.45)]'
              : 'py-6 bg-transparent'
          }
        `}
      >
        <div className="w-full flex items-center justify-between">

          {/* LEFT */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="relative flex items-center gap-3 cursor-pointer select-none"
          >

            {/* LOGO */}
            <div className="relative w-10 h-10 flex items-center justify-center">

              {/* RED GLOW */}
              <div className="absolute inset-0 rounded-full bg-red-900/20 blur-2xl scale-150 animate-pulse" />

              {/* ROTATING RING */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: 'linear'
                }}
                className="
                  absolute inset-0
                  rounded-full
                  border border-red-900/30
                "
              />

              {/* LOTTIE */}
              <div className="relative z-10 scale-[1.15]">
                <Player
                  autoplay
                  loop
                  src={akatsukiAnimation}
                  className="w-full h-full"
                />
              </div>

            </div>

            {/* TEXT */}
            <div className="flex flex-col leading-none">

              <span className="text-white text-sm tracking-[0.45em] uppercase font-semibold">
                Akatsuki
              </span>

              <span className="text-red-700 text-[10px] tracking-[0.35em] uppercase mt-2">
                S-Rank Organization
              </span>

            </div>

          </motion.div>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <motion.a
                key={link}
                whileHover={{ y: -2 }}
                href="#"
                className="
                  relative
                  text-[11px]
                  uppercase
                  tracking-[0.35em]
                  text-gray-400
                  hover:text-white
                  transition-all
                  duration-300
                  group
                "
              >
                {link}

                <span
                  className="
                    absolute
                    left-0
                    -bottom-2
                    w-0
                    h-px
                    bg-red-700
                    group-hover:w-full
                    transition-all
                    duration-500
                  "
                />
              </motion.a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center">

            <motion.button
              whileHover={{
                scale: 1.04,
                boxShadow: '0 0 40px rgba(120,0,0,0.35)'
              }}
              whileTap={{ scale: 0.98 }}
              className="
                relative
                overflow-hidden
                border
                border-red-900/60
                bg-black/40
                px-7
                py-3
                text-[10px]
                uppercase
                tracking-[0.45em]
                text-red-500
                hover:text-white
                transition-all
                duration-500
              "
            >

              <span className="relative z-10">
                Enter Void
              </span>

              <div
                className="
                  absolute inset-0
                  bg-red-900/0
                  hover:bg-red-900/80
                  transition-all
                  duration-500
                "
              />

            </motion.button>

          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
            className="
              fixed top-0 left-0
              w-full h-screen
              z-[9998]
              bg-black/95
              backdrop-blur-2xl
              flex flex-col
              items-center
              justify-center
              gap-10
            "
          >

            {links.map((link, i) => (
              <motion.a
                key={link}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                href="#"
                className="
                  text-white
                  text-xl
                  uppercase
                  tracking-[0.4em]
                "
              >
                {link}
              </motion.a>
            ))}

          </motion.div>
        )}

      </AnimatePresence>
    </>
  )
}