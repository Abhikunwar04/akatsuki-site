import { Player } from '@lottiefiles/react-lottie-player'
import akatsukiAnimation from '../assets/akatsuki.json'

import { useEffect, useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = ['Manifesto', 'Members', 'Philosophy', 'Legacy']

/* ── Magnetic button hook ── */
function useMagnetic(strength = 0.35) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 18 })
  const sy = useSpring(y, { stiffness: 200, damping: 18 })

  const onMove = useCallback(e => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    x.set((e.clientX - cx) * strength)
    y.set((e.clientY - cy) * strength)
  }, [x, y, strength])

  const onLeave = useCallback(() => { x.set(0); y.set(0) }, [x, y])

  return { ref, sx, sy, onMove, onLeave }
}

/* ── Glitch text ── */
function GlitchText({ text, className, style }) {
  const [glitching, setGlitching] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    const schedule = () => {
      const delay = 3000 + Math.random() * 5000
      timerRef.current = setTimeout(() => {
        setGlitching(true)
        setTimeout(() => { setGlitching(false); schedule() }, 400)
      }, delay)
    }
    schedule()
    return () => clearTimeout(timerRef.current)
  }, [])

  return (
    <span className={className} style={{ position: 'relative', display: 'inline-block', ...style }}>
      {text}
      {glitching && (
        <>
          <span style={{
            position: 'absolute', inset: 0,
            color: '#ff2020',
            clipPath: 'inset(30% 0 40% 0)',
            transform: 'translateX(-3px)',
            animation: 'glitch-r 0.12s steps(1) infinite',
            pointerEvents: 'none',
          }}>{text}</span>
          <span style={{
            position: 'absolute', inset: 0,
            color: '#00e5ff',
            clipPath: 'inset(60% 0 10% 0)',
            transform: 'translateX(3px)',
            animation: 'glitch-b 0.1s steps(1) infinite',
            pointerEvents: 'none',
          }}>{text}</span>
        </>
      )}
    </span>
  )
}

/* ── Nav link with animated underline + number ── */
function NavLink({ link, index }) {
  const [hovered, setHovered] = useState(false)
  const mag = useMagnetic(0.25)

  return (
    <motion.a
      ref={mag.ref}
      href="#"
      style={{ x: mag.sx, y: mag.sy }}
      onMouseMove={mag.onMove}
      onMouseLeave={() => { mag.onLeave(); setHovered(false) }}
      onMouseEnter={() => setHovered(true)}
      className="relative flex flex-col items-center cursor-pointer select-none"
      style={{
        textDecoration: 'none',
        x: mag.sx,
        y: mag.sy,
      }}
    >
      {/* INDEX NUMBER */}
      <motion.span
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 4 }}
        transition={{ duration: 0.2 }}
        style={{
          fontSize: '0.5rem',
          letterSpacing: '0.2em',
          color: '#7f1d1d',
          fontFamily: "'Rajdhani', sans-serif",
          fontWeight: 700,
          marginBottom: 2,
          lineHeight: 1,
        }}
      >
        0{index + 1}
      </motion.span>

      {/* LINK TEXT */}
      <span style={{
        fontSize: '0.65rem',
        textTransform: 'uppercase',
        letterSpacing: '0.38em',
        color: hovered ? '#fff' : '#6b7280',
        transition: 'color 0.3s',
        fontFamily: "'Rajdhani', sans-serif",
        fontWeight: 600,
        lineHeight: 1,
      }}>
        {link}
      </span>

      {/* UNDERLINE — animated fill */}
      <div style={{ position: 'relative', width: '100%', height: 1, marginTop: 6 }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(127,29,29,0.25)',
        }} />
        <motion.div
          animate={{ scaleX: hovered ? 1 : 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(90deg, #7f1d1d, #ef4444)',
            transformOrigin: 'left',
          }}
        />
        {/* DOT AT END */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0, scaleX: hovered ? 1 : 0 }}
          style={{
            position: 'absolute', right: 0, top: -2,
            width: 4, height: 4,
            borderRadius: '50%',
            background: '#ef4444',
            transformOrigin: 'right',
          }}
        />
      </div>
    </motion.a>
  )
}

/* ── CTA Button ── */
function CTAButton() {
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)
  const mag = useMagnetic(0.4)

  const handleClick = () => {
    setClicked(true)
    setTimeout(() => setClicked(false), 600)
  }

  return (
    <motion.button
      ref={mag.ref}
      style={{ x: mag.sx, y: mag.sy }}
      onMouseMove={mag.onMove}
      onMouseLeave={() => { mag.onLeave(); setHovered(false) }}
      onMouseEnter={() => setHovered(true)}
      onClick={handleClick}
      whileTap={{ scale: 0.96 }}
      className="relative overflow-hidden cursor-pointer"
      style={{
        border: '1px solid',
        borderColor: hovered ? 'rgba(239,68,68,0.7)' : 'rgba(127,29,29,0.5)',
        background: 'transparent',
        padding: '10px 28px',
        transition: 'border-color 0.4s',
        x: mag.sx,
        y: mag.sy,
      }}
    >
      {/* FILL WIPE */}
      <motion.div
        animate={{ scaleY: hovered ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(160deg, #7f1d1d, #450a0a)',
          transformOrigin: 'bottom',
        }}
      />

      {/* CORNER ACCENTS */}
      {['tl','tr','bl','br'].map(c => (
        <motion.div
          key={c}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'absolute',
            width: 6, height: 6,
            top:    c.includes('t') ? 3 : 'auto',
            bottom: c.includes('b') ? 3 : 'auto',
            left:   c.includes('l') ? 3 : 'auto',
            right:  c.includes('r') ? 3 : 'auto',
            borderTop:    c.includes('t') ? '1px solid #ef4444' : 'none',
            borderBottom: c.includes('b') ? '1px solid #ef4444' : 'none',
            borderLeft:   c.includes('l') ? '1px solid #ef4444' : 'none',
            borderRight:  c.includes('r') ? '1px solid #ef4444' : 'none',
          }}
        />
      ))}

      <span style={{
        position: 'relative', zIndex: 1,
        fontSize: '0.6rem',
        textTransform: 'uppercase',
        letterSpacing: '0.45em',
        color: hovered ? '#fff' : '#ef4444',
        fontFamily: "'Rajdhani', sans-serif",
        fontWeight: 700,
        transition: 'color 0.3s',
      }}>
        {clicked ? 'Joining...' : 'Enter Void'}
      </span>

      {/* CLICK RIPPLE */}
      <AnimatePresence>
        {clicked && (
          <motion.div
            initial={{ scale: 0, opacity: 0.6 }}
            animate={{ scale: 4, opacity: 0 }}
            exit={{}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(239,68,68,0.3)',
              borderRadius: '50%',
              pointerEvents: 'none',
            }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  )
}

/* ── Mobile Menu ── */
function MobileMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }}
          animate={{ clipPath: 'circle(150% at calc(100% - 2.5rem) 2.5rem)' }}
          exit={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed', inset: 0,
            zIndex: 9998,
            background: '#000',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2.5rem',
          }}
        >
          {/* BG KANJI */}
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            pointerEvents: 'none', overflow: 'hidden',
          }}>
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 0.04, scale: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              style={{
                fontSize: '45vw',
                fontFamily: 'serif',
                color: '#ef4444',
                fontWeight: 900,
                userSelect: 'none',
                lineHeight: 1,
              }}
            >暁</motion.span>
          </div>

          {/* HORIZONTAL RULE TOP */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.35, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute', top: '15%', left: '8%', right: '8%',
              height: 1,
              background: 'linear-gradient(90deg, transparent, rgba(127,29,29,0.6), transparent)',
              transformOrigin: 'left',
            }}
          />

          {/* LINKS */}
          {links.map((link, i) => (
            <motion.a
              key={link}
              href="#"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ delay: 0.25 + i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={onClose}
              style={{
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'baseline',
                gap: '1.2rem',
                position: 'relative', zIndex: 1,
              }}
            >
              <span style={{
                fontSize: '0.6rem',
                color: '#7f1d1d',
                fontFamily: "'Rajdhani', sans-serif",
                fontWeight: 700,
                letterSpacing: '0.2em',
              }}>0{i + 1}</span>
              <span style={{
                fontSize: 'clamp(2rem, 8vw, 3.5rem)',
                color: '#fff',
                fontFamily: "'Cinzel', serif",
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                lineHeight: 1,
              }}>{link}</span>
            </motion.a>
          ))}

          {/* HORIZONTAL RULE BOTTOM */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute', bottom: '15%', left: '8%', right: '8%',
              height: 1,
              background: 'linear-gradient(90deg, transparent, rgba(127,29,29,0.6), transparent)',
              transformOrigin: 'right',
            }}
          />

          {/* BOTTOM TAGLINE */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            style={{
              position: 'absolute', bottom: '8%',
              fontSize: '0.55rem',
              letterSpacing: '0.5em',
              color: 'rgba(255,255,255,0.15)',
              fontFamily: "'Rajdhani', sans-serif",
              textTransform: 'uppercase',
            }}
          >
            Pain is the only truth
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ── Main Navbar ── */
export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [open, setOpen]             = useState(false)
  const [scrollPct, setScrollPct]   = useState(0)
  const [visible, setVisible]       = useState(true)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y   = window.scrollY
      const max = document.body.scrollHeight - window.innerHeight
      setScrolled(y > 20)
      setScrollPct(max > 0 ? (y / max) * 100 : 0)
      setVisible(y < lastY.current || y < 80)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Rajdhani:wght@400;600;700&display=swap');
        @keyframes glitch-r { 0%{transform:translateX(-3px) skewX(-5deg)} 50%{transform:translateX(-1px)} 100%{transform:translateX(-4px) skewX(3deg)} }
        @keyframes glitch-b { 0%{transform:translateX(3px) skewX(3deg)}  50%{transform:translateX(1px)}  100%{transform:translateX(4px) skewX(-5deg)} }
        @keyframes spin-slow { to { transform: rotate(360deg); } }
        @keyframes spin-rev  { to { transform: rotate(-360deg); } }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
      `}</style>

      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, width: '100%',
          zIndex: 9999,
          transition: 'padding 0.5s, background 0.5s',
          padding: scrolled ? '12px 24px' : '20px 24px',
          background: scrolled ? 'rgba(0,0,0,0.65)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(127,29,29,0.3)' : '1px solid transparent',
          boxShadow: scrolled ? '0 8px 40px rgba(0,0,0,0.5)' : 'none',
        }}
      >

        {/* SCROLL PROGRESS BAR */}
        <motion.div
          style={{
            position: 'absolute', top: 0, left: 0,
            height: 2,
            width: `${scrollPct}%`,
            background: 'linear-gradient(90deg, #7f1d1d, #ef4444, #fca5a5)',
            boxShadow: '0 0 12px rgba(239,68,68,0.6)',
            transition: 'width 0.1s linear',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>

          {/* ── LOGO ── */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            style={{ display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer', userSelect: 'none' }}
          >
            {/* LOGO MARK */}
            <div style={{ position: 'relative', width: 44, height: 44 }}>

              {/* OUTER RING — slow spin */}
              <div style={{
                position: 'absolute', inset: -4,
                borderRadius: '50%',
                border: '1px solid rgba(127,29,29,0.5)',
                animation: 'spin-slow 14s linear infinite',
              }}>
                {/* TICK MARKS */}
                {[0,60,120,180,240,300].map(deg => (
                  <div key={deg} style={{
                    position: 'absolute',
                    width: 3, height: 1,
                    background: '#7f1d1d',
                    top: '50%', left: '50%',
                    transform: `rotate(${deg}deg) translateX(22px)`,
                    transformOrigin: '0 0',
                  }} />
                ))}
              </div>

              {/* INNER RING — reverse spin */}
              <div style={{
                position: 'absolute', inset: 2,
                borderRadius: '50%',
                border: '1px dashed rgba(127,29,29,0.3)',
                animation: 'spin-rev 8s linear infinite',
              }} />

              {/* GLOW */}
              <div style={{
                position: 'absolute', inset: 0,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(127,29,29,0.25), transparent 70%)',
                filter: 'blur(6px)',
              }} />

              {/* LOTTIE */}
              <div style={{ position: 'relative', zIndex: 2 }}>
                <Player autoplay loop src={akatsukiAnimation} style={{ width: 44, height: 44 }} />
              </div>
            </div>

            {/* WORDMARK */}
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
              <span style={{
                fontFamily: "'Cinzel', serif",
                fontWeight: 900,
                fontSize: '1rem',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                background: 'linear-gradient(90deg, #fff 0%, #fca5a5 40%, #fff 60%, #fca5a5 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                animation: 'shimmer 4s linear infinite',
              }}>
                <GlitchText text="Akatsuki" />
              </span>
              <span style={{
                fontFamily: "'Rajdhani', sans-serif",
                fontWeight: 700,
                fontSize: '0.5rem',
                letterSpacing: '0.45em',
                textTransform: 'uppercase',
                color: '#7f1d1d',
                marginTop: 5,
              }}>
                S-Rank Organization
              </span>
            </div>
          </motion.div>

          {/* ── DESKTOP NAV ── */}
          <nav style={{ display: 'none', alignItems: 'center', gap: 40 }}
               className="hidden md:flex">
            {links.map((link, i) => (
              <NavLink key={link} link={link} index={i} />
            ))}
          </nav>

          {/* ── RIGHT: CTA + MOBILE TOGGLE ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>

            {/* DESKTOP CTA */}
            <div className="hidden md:block">
              <CTAButton />
            </div>

            {/* MOBILE TOGGLE */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setOpen(v => !v)}
              className="md:hidden"
              style={{
                background: 'none',
                border: '1px solid rgba(127,29,29,0.5)',
                color: '#fff',
                width: 38, height: 38,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={open ? 'x' : 'menu'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0,   opacity: 1 }}
                  exit={{    rotate:  90, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  {open ? <X size={18} /> : <Menu size={18} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>

        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}