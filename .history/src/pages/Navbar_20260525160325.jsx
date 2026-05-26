import { Player } from '@lottiefiles/react-lottie-player'
import akatsukiAnimation from '../assets/akatsuki.json'

import { useEffect, useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = ['Manifesto', 'Members', 'Philosophy', 'Legacy']

/* ── Magnetic hook ── */
function useMagnetic(strength = 0.3) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 18 })
  const sy = useSpring(y, { stiffness: 200, damping: 18 })
  const onMove = useCallback(e => {
    const el = ref.current; if (!el) return
    const r = el.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width  / 2) * strength)
    y.set((e.clientY - r.top  - r.height / 2) * strength)
  }, [x, y, strength])
  const onLeave = useCallback(() => { x.set(0); y.set(0) }, [x, y])
  return { ref, sx, sy, onMove, onLeave }
}

/* ── Shimmer + Glitch wordmark ── */
function AkatsukiWordmark() {
  const [glitch, setGlitch] = useState(false)
  const t = useRef(null)
  useEffect(() => {
    const schedule = () => {
      t.current = setTimeout(() => {
        setGlitch(true)
        setTimeout(() => { setGlitch(false); schedule() }, 380)
      }, 3500 + Math.random() * 4000)
    }
    schedule()
    return () => clearTimeout(t.current)
  }, [])

  return (
    /* FIX: wrapper keeps layout; inner spans handle colour — NO WebkitTextFillColor on parent */
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {/* BASE TEXT — shimmer via background-clip */}
      <span
        className="akatsuki-shimmer"
        style={{
          fontFamily: "'Cinzel', serif",
          fontWeight: 900,
          fontSize: '1.05rem',
          letterSpacing: '0.38em',
          textTransform: 'uppercase',
          visibility: glitch ? 'hidden' : 'visible',
          /* shimmer applied via .akatsuki-shimmer class in <style> below */
        }}
      >
        Akatsuki
      </span>

      {/* GLITCH LAYERS */}
      {glitch && (
        <span style={{
          position: 'absolute', inset: 0,
          fontFamily: "'Cinzel', serif",
          fontWeight: 900,
          fontSize: '1.05rem',
          letterSpacing: '0.38em',
          textTransform: 'uppercase',
          color: '#fff',
          display: 'flex', alignItems: 'center',
        }}>
          {/* red slice */}
          <span style={{
            position: 'absolute', inset: 0,
            color: '#ff2020',
            clipPath: 'inset(25% 0 45% 0)',
            transform: 'translateX(-4px) skewX(-4deg)',
          }}>Akatsuki</span>
          {/* cyan slice */}
          <span style={{
            position: 'absolute', inset: 0,
            color: '#00e5ff',
            clipPath: 'inset(60% 0 5% 0)',
            transform: 'translateX(4px) skewX(3deg)',
          }}>Akatsuki</span>
          {/* white base (middle slice) */}
          <span style={{
            position: 'absolute', inset: 0,
            color: '#fff',
            clipPath: 'inset(45% 0 30% 0)',
          }}>Akatsuki</span>
        </span>
      )}
    </div>
  )
}

/* ── Single nav link ── */
function NavLink({ link, index }) {
  const [hovered, setHovered] = useState(false)
  const mag = useMagnetic(0.25)
  return (
    <motion.a
      ref={mag.ref}
      href="#"
      onMouseMove={mag.onMove}
      onMouseLeave={() => { mag.onLeave(); setHovered(false) }}
      onMouseEnter={() => setHovered(true)}
      style={{
        x: mag.sx, y: mag.sy,
        textDecoration: 'none',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        cursor: 'pointer', userSelect: 'none',
      }}
    >
      {/* INDEX */}
      <motion.span
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 5 }}
        transition={{ duration: 0.18 }}
        style={{
          fontSize: '0.48rem', letterSpacing: '0.2em',
          color: '#991b1b', fontFamily: "'Rajdhani', sans-serif",
          fontWeight: 700, lineHeight: 1, marginBottom: 3,
        }}
      >0{index + 1}</motion.span>

      {/* TEXT */}
      <span style={{
        fontSize: '0.63rem', textTransform: 'uppercase', letterSpacing: '0.38em',
        color: hovered ? '#ffffff' : '#9ca3af',
        transition: 'color 0.28s',
        fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, lineHeight: 1,
      }}>{link}</span>

      {/* UNDERLINE */}
      <div style={{ position: 'relative', width: '100%', height: 1, marginTop: 7 }}>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(153,27,27,0.22)' }} />
        <motion.div
          animate={{ scaleX: hovered ? 1 : 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(90deg, #991b1b, #ef4444)',
            transformOrigin: 'left',
          }}
        />
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          style={{
            position: 'absolute', right: 0, top: -1.5,
            width: 4, height: 4, borderRadius: '50%', background: '#ef4444',
          }}
        />
      </div>
    </motion.a>
  )
}

/* ── CTA ── */
function CTAButton() {
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)
  const mag = useMagnetic(0.38)
  return (
    <motion.button
      ref={mag.ref}
      style={{
        x: mag.sx, y: mag.sy,
        position: 'relative', overflow: 'hidden', cursor: 'pointer',
        border: `1px solid ${hovered ? 'rgba(239,68,68,0.65)' : 'rgba(153,27,27,0.5)'}`,
        background: 'transparent',
        padding: '9px 26px',
        transition: 'border-color 0.35s',
      }}
      onMouseMove={mag.onMove}
      onMouseLeave={() => { mag.onLeave(); setHovered(false) }}
      onMouseEnter={() => setHovered(true)}
      onClick={() => { setClicked(true); setTimeout(() => setClicked(false), 600) }}
      whileTap={{ scale: 0.96 }}
    >
      {/* FILL WIPE */}
      <motion.div
        animate={{ scaleY: hovered ? 1 : 0 }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(155deg, #7f1d1d, #450a0a)',
          transformOrigin: 'bottom',
        }}
      />
      {/* CORNER BRACKETS */}
      {['tl','tr','bl','br'].map(c => (
        <motion.div key={c} animate={{ opacity: hovered ? 1 : 0 }} transition={{ duration: 0.25 }} style={{
          position: 'absolute', width: 7, height: 7,
          top: c[0]==='t' ? 3 : 'auto', bottom: c[0]==='b' ? 3 : 'auto',
          left: c[1]==='l' ? 3 : 'auto', right: c[1]==='r' ? 3 : 'auto',
          borderTop:    c[0]==='t' ? '1px solid #ef4444' : 'none',
          borderBottom: c[0]==='b' ? '1px solid #ef4444' : 'none',
          borderLeft:   c[1]==='l' ? '1px solid #ef4444' : 'none',
          borderRight:  c[1]==='r' ? '1px solid #ef4444' : 'none',
        }} />
      ))}
      <span style={{
        position: 'relative', zIndex: 1,
        fontSize: '0.58rem', textTransform: 'uppercase', letterSpacing: '0.45em',
        color: hovered ? '#fff' : '#ef4444',
        fontFamily: "'Rajdhani', sans-serif", fontWeight: 700,
        transition: 'color 0.28s',
      }}>{clicked ? 'Joining…' : 'Enter Void'}</span>
      {/* RIPPLE */}
      <AnimatePresence>
        {clicked && (
          <motion.div
            initial={{ scale: 0, opacity: 0.55 }}
            animate={{ scale: 4, opacity: 0 }}
            exit={{}}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            style={{ position: 'absolute', inset: 0, background: 'rgba(239,68,68,0.28)', borderRadius: '50%', pointerEvents: 'none' }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  )
}

/* ── Mobile Menu — clip-path circle reveal ── */
function MobileMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: 'circle(0% at calc(100% - 35px) 35px)' }}
          animate={{ clipPath: 'circle(160% at calc(100% - 35px) 35px)' }}
          exit={{    clipPath: 'circle(0%   at calc(100% - 35px) 35px)' }}
          transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9998,
            background: '#000',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            gap: '2.2rem',
          }}
        >
          {/* BG KANJI */}
          <motion.span
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 0.04, scale: 1 }}
            transition={{ delay: 0.28, duration: 0.9 }}
            style={{
              position: 'absolute',
              fontSize: '48vw', fontFamily: 'serif', fontWeight: 900,
              color: '#ef4444', userSelect: 'none', lineHeight: 1, pointerEvents: 'none',
            }}
          >暁</motion.span>

          {/* RULE TOP */}
          <motion.div
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute', top: '14%', left: '8%', right: '8%',
              height: 1, transformOrigin: 'left',
              background: 'linear-gradient(90deg, transparent, rgba(153,27,27,0.55), transparent)',
            }}
          />

          {/* LINKS */}
          {links.map((link, i) => (
            <motion.a
              key={link} href="#"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{    opacity: 0, x: -30 }}
              transition={{ delay: 0.22 + i * 0.09, duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              onClick={onClose}
              style={{
                textDecoration: 'none', position: 'relative', zIndex: 1,
                display: 'flex', alignItems: 'baseline', gap: '1.1rem',
              }}
            >
              <span style={{
                fontSize: '0.58rem', color: '#991b1b',
                fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: '0.22em',
              }}>0{i + 1}</span>
              <span style={{
                fontSize: 'clamp(2rem, 9vw, 3.8rem)',
                color: '#fff', fontFamily: "'Cinzel', serif",
                fontWeight: 700, letterSpacing: '0.06em',
                textTransform: 'uppercase', lineHeight: 1,
              }}>{link}</span>
            </motion.a>
          ))}

          {/* RULE BOTTOM */}
          <motion.div
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
            transition={{ delay: 0.48, duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute', bottom: '14%', left: '8%', right: '8%',
              height: 1, transformOrigin: 'right',
              background: 'linear-gradient(90deg, transparent, rgba(153,27,27,0.55), transparent)',
            }}
          />

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            style={{
              position: 'absolute', bottom: '7%',
              fontSize: '0.53rem', letterSpacing: '0.48em',
              color: 'rgba(255,255,255,0.13)',
              fontFamily: "'Rajdhani', sans-serif", textTransform: 'uppercase',
            }}
          >Pain is the only truth</motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ── MAIN EXPORT ── */
export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [open,      setOpen]      = useState(false)
  const [scrollPct, setScrollPct] = useState(0)
  const [visible,   setVisible]   = useState(true)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y   = window.scrollY
      const max = document.body.scrollHeight - window.innerHeight
      setScrolled(y > 20)
      setScrollPct(max > 0 ? (y / max) * 100 : 0)
      setVisible(y <= lastY.current || y < 80)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ── GLOBAL STYLES ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Rajdhani:wght@400;600;700&display=swap');

        @keyframes spin-cw  { to { transform: rotate(360deg);  } }
        @keyframes spin-ccw { to { transform: rotate(-360deg); } }

        /* Shimmer: only background-clip, NOT WebkitTextFillColor on element that contains GlitchText */
        .akatsuki-shimmer {
          background: linear-gradient(90deg, #ffffff 0%, #fca5a5 35%, #ffffff 55%, #fca5a5 100%);
          background-size: 250% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: ak-shimmer 3.5s linear infinite;
          display: inline-block;
        }
        @keyframes ak-shimmer {
          0%   { background-position: -250% center; }
          100% { background-position:  250% center; }
        }
      `}</style>

      {/* ── NAV BAR ── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: visible ? 0 : -80, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, width: '100%',
          zIndex: 9999,
          padding: scrolled ? '10px 28px' : '18px 28px',
          background: scrolled ? 'rgba(4,4,8,0.72)' : 'transparent',
          backdropFilter: scrolled ? 'blur(22px) saturate(160%)' : 'none',
          borderBottom: `1px solid ${scrolled ? 'rgba(153,27,27,0.28)' : 'transparent'}`,
          boxShadow: scrolled ? '0 6px 36px rgba(0,0,0,0.55)' : 'none',
          transition: 'padding 0.45s, background 0.45s, border-color 0.45s, box-shadow 0.45s',
        }}
      >
        {/* SCROLL PROGRESS */}
        <div style={{
          position: 'absolute', top: 0, left: 0,
          height: 2, width: `${scrollPct}%`,
          background: 'linear-gradient(90deg, #7f1d1d, #ef4444, #fca5a5)',
          boxShadow: '0 0 10px rgba(239,68,68,0.5)',
          transition: 'width 0.12s linear',
          pointerEvents: 'none',
        }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* ── LOGO ── */}
          <motion.div
            whileHover={{ scale: 1.025 }}
            style={{ display: 'flex', alignItems: 'center', gap: 13, cursor: 'pointer', userSelect: 'none', flexShrink: 0 }}
          >
            {/* ICON MARK */}
            <div style={{ position: 'relative', width: 44, height: 44, flexShrink: 0 }}>
              {/* outer ring */}
              <div style={{
                position: 'absolute', top: -5, left: -5, right: -5, bottom: -5,
                borderRadius: '50%', border: '1px solid rgba(153,27,27,0.45)',
                animation: 'spin-cw 13s linear infinite',
              }}>
                {[0,60,120,180,240,300].map(d => (
                  <div key={d} style={{
                    position: 'absolute', width: 4, height: 1, background: '#991b1b',
                    top: '50%', left: '50%',
                    transform: `rotate(${d}deg) translateX(25px)`,
                    transformOrigin: '0 0',
                  }} />
                ))}
              </div>
              {/* inner dashed ring */}
              <div style={{
                position: 'absolute', top: 3, left: 3, right: 3, bottom: 3,
                borderRadius: '50%', border: '1px dashed rgba(153,27,27,0.3)',
                animation: 'spin-ccw 7s linear infinite',
              }} />
              {/* glow */}
              <div style={{
                position: 'absolute', inset: 0, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(153,27,27,0.3) 0%, transparent 68%)',
                filter: 'blur(5px)', pointerEvents: 'none',
              }} />
              {/* lottie */}
              <div style={{ position: 'absolute', inset: 0, zIndex: 2 }}>
                <Player autoplay loop src={akatsukiAnimation} style={{ width: 44, height: 44 }} />
              </div>
            </div>

            {/* WORDMARK — FIX: text container does NOT use WebkitTextFillColor */}
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, gap: 5 }}>
              <AkatsukiWordmark />
              <span style={{
                fontFamily: "'Rajdhani', sans-serif",
                fontWeight: 700, fontSize: '0.48rem',
                letterSpacing: '0.44em', textTransform: 'uppercase',
                color: '#991b1b',
              }}>S-Rank Organization</span>
            </div>
          </motion.div>

          {/* ── DESKTOP LINKS — FIX: removed inline display:none that fought Tailwind ── */}
          <div className="hidden md:flex" style={{ alignItems: 'center', gap: 38 }}>
            {links.map((link, i) => (
              <NavLink key={link} link={link} index={i} />
            ))}
          </div>

          {/* ── RIGHT SIDE ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
            <div className="hidden md:block">
              <CTAButton />
            </div>

            {/* HAMBURGER — FIX: explicitly hidden on md+ so it never shows on desktop */}
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={() => setOpen(v => !v)}
              className="flex md:hidden"
              style={{
                background: 'none',
                border: '1px solid rgba(153,27,27,0.5)',
                color: '#fff', width: 38, height: 38,
                alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', overflow: 'hidden', flexShrink: 0,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={open ? 'x' : 'm'}
                  initial={{ rotate: -80, opacity: 0 }}
                  animate={{ rotate: 0,   opacity: 1 }}
                  exit={{    rotate:  80, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  {open ? <X size={17} /> : <Menu size={17} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>

        </div>
      </motion.nav>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}