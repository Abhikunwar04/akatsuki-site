# `src/pages/Navbar.jsx`

```jsx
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
        className={`
          fixed
          top-0
          left-0
          w-full
          z-[9999]
          transition-all
          duration-500
          px-6
          md:px-10
          ${
            scrolled
              ? 'py-4 bg-black/55 backdrop-blur-2xl border-b border-red-950/40 shadow-[0_10px_50px_rgba(0,0,0,0.45)]'
              : 'py-6 bg-transparent'
          }
        `}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* LOGO */}
          <motion.div
            whileHover={{ scale: 1.04 }}
            className="relative flex items-center gap-4 cursor-pointer select-none"
          >
            <div className="relative">

              <div className="absolute inset-0 rounded-full bg-red-900/30 blur-xl scale-150" />

              <div
                className="
                  relative
                  w-10
                  h-10
                  rounded-full
                  border
                  border-red-800/50
                  flex
                  items-center
                  justify-center
                  bg-black/60
                  backdrop-blur-md
                  overflow-hidden
                "
              >
                <div
                  className="
                    w-5
                    h-5
                    rounded-full
                    border-2
                    border-red-700
                    shadow-[0_0_20px_rgba(120,0,0,0.7)]
                  "
                />
              </div>
            </div>

            <div className="flex flex-col leading-none">
              <span className="text-white text-sm tracking-[0.45em] uppercase font-semibold">
                Akatsuki
              </span>

              <span className="text-red-800 text-[10px] tracking-[0.35em] uppercase mt-2">
                S-Rank Organization
              </span>
            </div>
          </motion.div>

          {/* DESKTOP LINKS */}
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
                  transition-colors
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
          <div className="hidden md:flex items-center gap-4">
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
                backdrop-blur-xl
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
                  absolute
                  inset-0
                  bg-red-900/0
                  hover:bg-red-900/80
                  transition-all
                  duration-500
                "
              />
            </motion.button>
          </div>

          {/* MOBILE BUTTON */}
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
              fixed
              top-0
              left-0
              w-full
              h-screen
              z-[9998]
              bg-black/95
              backdrop-blur-2xl
              flex
              flex-col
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
                className="text-white text-xl uppercase tracking-[0.4em]"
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
```

---

# `Home.jsx` me add karo

Top pe import:

```jsx
import Navbar from './Navbar'
```

Fir:

```jsx
<main className="bg-black overflow-hidden">
  <Navbar />

  <Hero />

  <div className="h-px w-full bg-linear-to-r from-transparent via-red-900/40 to-transparent" />

  <Manifesto />

  <div className="h-px w-full bg-linear-to-r from-transparent via-red-900/40 to-transparent" />

  <Members />
</main>
```

---

# Features

* cinematic transparent navbar
* blur glassmorphism effect
* anime luxury aesthetic
* ultra minimal typography
* premium hover animations
* mobile fullscreen menu
* glowing akatsuki core logo
* smooth scroll-state transitions
* AAA game/anime landing page vibe
