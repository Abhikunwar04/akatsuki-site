import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'


const painAudioRef  = useRef(null)
const hasPlayedRef  = useRef(false) 
/* ══════════════════════════════════════════
   CANVAS — Rain of Blood / Chakra Particles
══════════════════════════════════════════ */
function ChakraCanvas({ active }) {
  const canvasRef = useRef(null)
  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let W, H, particles, raf

    const resize = () => {
      W = canvas.width  = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
    }


    // Top pe add karo
const painAudioRef  = useRef(null)
const hasPlayedRef  = useRef(false)   // guard — sirf ek baar bajega

// Audio element mount pe bana lo
useEffect(() => {
  const audio = new Audio('/pain-voice.mp3')
  audio.volume = 0.9
  audio.preload = 'auto'
  painAudioRef.current = audio
  return () => { audio.pause(); audio.src = '' }
}, [])

// Existing IntersectionObserver ko replace karo
useEffect(() => {
  if (!entered) return

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!videoRef.current) return

      if (entry.isIntersecting) {
        // Hero wapas dikh raha hai — video resume
        videoRef.current.muted  = false
        videoRef.current.volume = 0.75
        videoRef.current.play().catch(() => {})
      } else {
        // Hero screen se bahar — video band karo
        videoRef.current.pause()
        videoRef.current.muted = true

        // Pain ki voice — sirf pehli baar
        if (!hasPlayedRef.current && painAudioRef.current) {
          hasPlayedRef.current = true
          painAudioRef.current.play().catch(() => {})
        }
      }
    },
    { threshold: 0.1 }   // 10% se kam dikhne pe trigger
  )

  if (sectionRef.current) observer.observe(sectionRef.current)
  return () => observer.disconnect()
}, [entered])
    class Drop {
      constructor() { this.reset(true) }
      reset(init = false) {
        this.x    = Math.random() * W
        this.y    = init ? Math.random() * H : -20
        this.len  = 40  + Math.random() * 80
        this.spd  = 6   + Math.random() * 10
        this.w    = 0.5 + Math.random() * 1
        this.alpha= 0.08 + Math.random() * 0.18
        this.hue  = Math.random() < 0.85 ? 0 : 200 + Math.random() * 40
      }
      tick() {
        ctx.beginPath()
        const grad = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.len)
        grad.addColorStop(0, `hsla(${this.hue},90%,45%,0)`)
        grad.addColorStop(1, `hsla(${this.hue},90%,60%,${this.alpha})`)
        ctx.strokeStyle = grad
        ctx.lineWidth   = this.w
        ctx.moveTo(this.x, this.y)
        ctx.lineTo(this.x, this.y + this.len)
        ctx.stroke()
        this.y += this.spd
        if (this.y > H + this.len) this.reset()
      }
    }

    class Ember {
      constructor() { this.reset() }
      reset() {
        this.x  = Math.random() * W
        this.y  = H + 10
        this.vx = (Math.random() - 0.5) * 0.8
        this.vy = -(1 + Math.random() * 2.5)
        this.r  = 0.8 + Math.random() * 1.8
        this.a  = 0.4 + Math.random() * 0.5
        this.da = 0.004 + Math.random() * 0.006
      }
      tick() {
        this.x += this.vx; this.y += this.vy; this.a -= this.da
        if (this.a <= 0) this.reset()
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(200,20,20,${this.a})`
        ctx.fill()
      }
    }

    resize()
    particles = [
      ...Array.from({ length: 120 }, () => new Drop()),
      ...Array.from({ length:  60 }, () => new Ember()),
    ]
    window.addEventListener('resize', resize)

    const tick = () => {
      ctx.clearRect(0, 0, W, H)
      particles.forEach(p => p.tick())
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [active])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        zIndex: 3, pointerEvents: 'none',
        opacity: active ? 1 : 0,
        transition: 'opacity 1.5s ease',
        mixBlendMode: 'screen',   /* ✅ composites on top of video — no black bg */
      }}
    />
  )
}

/* ══════════════════════════════════════════
   RINNEGAN EYE — SVG pulse ring
══════════════════════════════════════════ */
function RinneganEye({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.6 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 5, pointerEvents: 'none',
            width: 'min(45vw, 380px)', height: 'min(45vw, 380px)',
          }}
        >
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
            <defs>
              <radialGradient id="rg1" cx="50%" cy="50%" r="50%">
                <stop offset="0%"   stopColor="#6d28d9" stopOpacity="0.9" />
                <stop offset="40%"  stopColor="#4c1d95" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#000"    stopOpacity="0" />
              </radialGradient>
              <radialGradient id="rg2" cx="50%" cy="50%" r="50%">
                <stop offset="0%"  stopColor="#7c3aed" stopOpacity="1" />
                <stop offset="100%" stopColor="#4c1d95" stopOpacity="0.4" />
              </radialGradient>
            </defs>
            {/* GLOW BG */}
            <circle cx="100" cy="100" r="95" fill="url(#rg1)" />
            {/* RINNEGAN RINGS */}
            {[20,35,50,65,80].map((r, i) => (
              <circle key={r} cx="100" cy="100" r={r}
                fill="none" stroke="rgba(109,40,217,0.5)" strokeWidth="0.8"
                style={{ animation: `spin-${i%2===0?'cw':'ccw'} ${6+i*2}s linear infinite` }}
              />
            ))}
            {/* TOMOE — 3 circles on outer ring */}
            {[0,120,240].map(deg => {
              const rad = (deg - 90) * Math.PI / 180
              const cx  = 100 + 65 * Math.cos(rad)
              const cy  = 100 + 65 * Math.sin(rad)
              return (
                <g key={deg}>
                  <circle cx={cx} cy={cy} r="7" fill="#6d28d9" stroke="rgba(167,139,250,0.6)" strokeWidth="0.5" />
                  <circle cx={cx - 3} cy={cy - 2} r="2.5" fill="rgba(167,139,250,0.8)" />
                </g>
              )
            })}
            {/* IRIS */}
            <circle cx="100" cy="100" r="18" fill="url(#rg2)" />
            {/* PUPIL */}
            <circle cx="100" cy="100" r="7" fill="#0a0014" />
            {/* HIGHLIGHT */}
            <ellipse cx="95" cy="96" rx="3" ry="2" fill="rgba(255,255,255,0.35)" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ══════════════════════════════════════════
   SCAN-LINE OVERLAY
══════════════════════════════════════════ */
function ScanLines() {
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 4, pointerEvents: 'none',
      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.07) 3px, rgba(0,0,0,0.07) 4px)',
    }} />
  )
}

/* ══════════════════════════════════════════
   CINEMATIC LETTER REVEAL
══════════════════════════════════════════ */
function CinematicWord({ word, delay = 0, className, style }) {
  return (
    <span style={{ display: 'inline-flex', overflow: 'hidden', ...style }}>
      {word.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: '0%',   opacity: 1 }}
          transition={{
            duration: 0.75,
            delay: delay + i * 0.06,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ display: 'inline-block' }}
          className={className}
        >
          {char}
        </motion.span>
      ))}
    </span>
  )
}

/* ══════════════════════════════════════════
   GLITCH TEXT HOOK
══════════════════════════════════════════ */
function useGlitch(interval = [4000, 7000]) {
  const [on, setOn] = useState(false)
  const t = useRef(null)
  useEffect(() => {
    const schedule = () => {
      t.current = setTimeout(() => {
        setOn(true)
        setTimeout(() => { setOn(false); schedule() }, 350)
      }, interval[0] + Math.random() * (interval[1] - interval[0]))
    }
    schedule()
    return () => clearTimeout(t.current)
  }, [])
  return on
}

/* ══════════════════════════════════════════
   CURSOR RIPPLE
══════════════════════════════════════════ */
function CursorAura({ active }) {
  const x  = useMotionValue(-200)
  const y  = useMotionValue(-200)
  const sx = useSpring(x, { stiffness: 120, damping: 18 })
  const sy = useSpring(y, { stiffness: 120, damping: 18 })
  // ✅ useTransform called at top level, NOT inside style prop
  const tx = useTransform(sx, v => v - 120)
  const ty = useTransform(sy, v => v - 120)

  useEffect(() => {
    if (!active) return
    const move = e => { x.set(e.clientX); y.set(e.clientY) }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [active, x, y])

  // ✅ always render, use opacity to hide — keeps hooks order stable
  return (
    <motion.div
      style={{
        position: 'fixed', top: 0, left: 0,
        x: tx, y: ty,
        width: 240, height: 240,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,0,0,0.13) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 50,
        opacity: active ? 1 : 0,
      }}
    />
  )
}

/* ══════════════════════════════════════════
   ENTER SCREEN
══════════════════════════════════════════ */
function EnterScreen({ onEnter }) {
  const [hovering, setHovering] = useState(false)
  const glitch = useGlitch([2000, 4000])

  return (
    <motion.div
      key="enter"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
      transition={{ duration: 0.9 }}
      style={{
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: 40,
      }}
    >
      {/* EYEBROW */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7 }}
        style={{ display: 'flex', alignItems: 'center', gap: 16 }}
      >
        <div style={{ width: 40, height: 1, background: 'linear-gradient(to right, transparent, #7f1d1d)' }} />
        <span style={{
          fontFamily: "'Rajdhani', sans-serif", fontWeight: 700,
          fontSize: '0.62rem', letterSpacing: '0.5em',
          color: '#991b1b', textTransform: 'uppercase',
        }}>S — Rank Criminal Organization</span>
        <div style={{ width: 40, height: 1, background: 'linear-gradient(to left, transparent, #7f1d1d)' }} />
      </motion.div>

      {/* BIG KANJI */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: 'relative', lineHeight: 1 }}
      >
        {/* glow behind */}
        <div style={{
          position: 'absolute', inset: '-20%',
          background: 'radial-gradient(circle, rgba(139,0,0,0.25) 0%, transparent 65%)',
          filter: 'blur(20px)', pointerEvents: 'none',
        }} />
        <span
          style={{
            fontFamily: "'Cinzel', serif", fontWeight: 900,
            fontSize: 'clamp(5rem, 18vw, 11rem)',
            color: '#fff',
            letterSpacing: '-0.04em',
            textTransform: 'uppercase',
            position: 'relative',
            textShadow: '0 0 60px rgba(139,0,0,0.6)',
            display: 'block',
          }}
        >
          {glitch && (
            <>
              <span style={{
                position: 'absolute', inset: 0, color: '#ff1a1a',
                clipPath: 'inset(20% 0 55% 0)',
                transform: 'translateX(-5px) skewX(-3deg)',
                pointerEvents: 'none',
              }}>暁</span>
              <span style={{
                position: 'absolute', inset: 0, color: '#00d4ff',
                clipPath: 'inset(65% 0 8% 0)',
                transform: 'translateX(5px)',
                pointerEvents: 'none',
              }}>暁</span>
            </>
          )}
          暁
        </span>
      </motion.div>

      {/* ENTER BUTTON */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7 }}
        onHoverStart={() => setHovering(true)}
        onHoverEnd={() => setHovering(false)}
        whileTap={{ scale: 0.95 }}
        onClick={onEnter}
        style={{
          position: 'relative', overflow: 'hidden',
          border: `1px solid ${hovering ? 'rgba(239,68,68,0.7)' : 'rgba(127,29,29,0.5)'}`,
          background: 'rgba(0,0,0,0.5)',
          padding: '14px 52px', cursor: 'pointer',
          backdropFilter: 'blur(10px)',
          transition: 'border-color 0.3s',
        }}
      >
        {/* fill wipe */}
        <motion.div
          animate={{ scaleX: hovering ? 1 : 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(90deg, #7f1d1d, #b91c1c)',
            transformOrigin: 'left', zIndex: 0,
          }}
        />
        {/* corner accents */}
        {['tl','tr','bl','br'].map(c => (
          <motion.div key={c}
            animate={{ opacity: hovering ? 1 : 0.3 }}
            style={{
              position: 'absolute', width: 8, height: 8,
              top: c[0]==='t' ? 4 : 'auto', bottom: c[0]==='b' ? 4 : 'auto',
              left: c[1]==='l' ? 4 : 'auto', right: c[1]==='r' ? 4 : 'auto',
              borderTop:    c[0]==='t' ? '1.5px solid #ef4444' : 'none',
              borderBottom: c[0]==='b' ? '1.5px solid #ef4444' : 'none',
              borderLeft:   c[1]==='l' ? '1.5px solid #ef4444' : 'none',
              borderRight:  c[1]==='r' ? '1.5px solid #ef4444' : 'none',
            }}
          />
        ))}
        <span style={{
          position: 'relative', zIndex: 1,
          fontFamily: "'Rajdhani', sans-serif", fontWeight: 700,
          fontSize: '0.65rem', letterSpacing: '0.55em',
          color: hovering ? '#fff' : '#ef4444',
          textTransform: 'uppercase',
          transition: 'color 0.3s',
        }}>Enter Into The Akatsuki</span>
      </motion.button>

      {/* BOTTOM LABEL */}
      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        style={{
          fontFamily: "'Rajdhani', sans-serif",
          fontSize: '0.5rem', letterSpacing: '0.4em',
          color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase',
        }}
      >Those who do not know pain · cannot know true peace</motion.p>
    </motion.div>
  )
}

/* ══════════════════════════════════════════
   HERO CONTENT (post-enter)
══════════════════════════════════════════ */
function HeroContent() {
  const glitch = useGlitch([5000, 9000])
  const [showEye, setShowEye] = useState(false)
  const [linesDone, setLinesDone] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setShowEye(true),  800)
    const t2 = setTimeout(() => setShowEye(false), 3200)
    const t3 = setTimeout(() => setLinesDone(true), 600)
    return () => [t1,t2,t3].forEach(clearTimeout)
  }, [])

  return (
    <motion.div
      key="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: 28,
        textAlign: 'center',
      }}
    >
      {/* RINNEGAN REVEAL */}
      <RinneganEye visible={showEye} />

      {/* VERTICAL LABEL LEFT */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8, duration: 0.7 }}
        style={{
          position: 'absolute', left: 'clamp(24px, 4vw, 60px)',
          top: '50%', transform: 'translateY(-50%) rotate(-90deg)',
          transformOrigin: 'center',
          fontFamily: "'Rajdhani', sans-serif", fontWeight: 700,
          fontSize: '0.48rem', letterSpacing: '0.45em',
          color: 'rgba(153,27,27,0.7)', textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}
      >Amegakure · Hidden Rain</motion.div>

      {/* VERTICAL LABEL RIGHT */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8, duration: 0.7 }}
        style={{
          position: 'absolute', right: 'clamp(24px, 4vw, 60px)',
          top: '50%', transform: 'translateY(-50%) rotate(90deg)',
          transformOrigin: 'center',
          fontFamily: "'Rajdhani', sans-serif", fontWeight: 700,
          fontSize: '0.48rem', letterSpacing: '0.45em',
          color: 'rgba(153,27,27,0.7)', textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}
      >Nagato Uzumaki · 長門うずまき</motion.div>

      {/* EYEBROW LINE */}
      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ display: 'flex', alignItems: 'center', gap: 14 }}
      >
        <div style={{ height: 1, width: 50, background: 'linear-gradient(to right, transparent, #991b1b)' }} />
        <span style={{
          fontFamily: "'Rajdhani', sans-serif", fontWeight: 700,
          fontSize: '0.58rem', letterSpacing: '0.5em',
          color: '#991b1b', textTransform: 'uppercase',
        }}>S-Rank · Akatsuki Leader</span>
        <div style={{ height: 1, width: 50, background: 'linear-gradient(to left, transparent, #991b1b)' }} />
      </motion.div>

      {/* MAIN HEADING */}
      <div style={{ position: 'relative', lineHeight: 0.85 }}>
        {/* RED GLOW BEHIND PAIN */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{
            position: 'absolute', inset: '-30%',
            background: 'radial-gradient(ellipse, rgba(139,0,0,0.3) 0%, transparent 65%)',
            filter: 'blur(30px)', pointerEvents: 'none',
          }}
        />

        <h1 style={{ margin: 0, position: 'relative' }}>
          {/* PAIN — giant */}
          <div style={{ overflow: 'hidden', lineHeight: 0.9 }}>
            <motion.span
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'block',
                fontFamily: "'Cinzel', serif", fontWeight: 900,
                fontSize: 'clamp(5.5rem, 20vw, 13rem)',
                letterSpacing: '-0.04em',
                textTransform: 'uppercase',
                lineHeight: 0.85,
                position: 'relative',
              }}
            >
              {/* GLITCH LAYERS */}
              {glitch && <>
                <span style={{
                  position: 'absolute', inset: 0,
                  color: '#ff1a1a', clipPath: 'inset(15% 0 60% 0)',
                  transform: 'translateX(-6px) skewX(-4deg)', pointerEvents: 'none',
                }}>Pain</span>
                <span style={{
                  position: 'absolute', inset: 0,
                  color: '#00d4ff', clipPath: 'inset(70% 0 5% 0)',
                  transform: 'translateX(6px) skewX(2deg)', pointerEvents: 'none',
                }}>Pain</span>
              </>}
              {/* SHIMMER TEXT */}
              <span className="pain-shimmer">Pain</span>
            </motion.span>
          </div>

          {/* IS THE ONLY TRUTH */}
          <div style={{ overflow: 'hidden', marginTop: 8 }}>
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%',   opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'block',
                fontFamily: "'Rajdhani', sans-serif", fontWeight: 700,
                fontSize: 'clamp(0.9rem, 2.8vw, 1.6rem)',
                letterSpacing: '0.55em',
                color: '#991b1b',
                textTransform: 'uppercase',
              }}
            >Is The Only Truth</motion.span>
          </div>
        </h1>
      </div>

      {/* QUOTE */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        style={{
          fontFamily: "'Rajdhani', sans-serif", fontWeight: 400,
          fontSize: 'clamp(0.6rem, 1.4vw, 0.8rem)',
          letterSpacing: '0.3em', color: 'rgba(156,163,175,0.8)',
          textTransform: 'uppercase', maxWidth: 480,
          lineHeight: 1.9,
        }}
      >
        Those who do not know pain<br />cannot know true peace
      </motion.p>

      {/* STATS ROW */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.7 }}
        style={{ display: 'flex', gap: 'clamp(20px, 4vw, 60px)', marginTop: 8 }}
      >
        {[['10', 'Members'],['S-Rank','Threat Level'],['∞','Jutsu Range']].map(([num, label]) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: "'Cinzel', serif", fontWeight: 900,
              fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
              color: '#fff', letterSpacing: '0.05em',
              textShadow: '0 0 20px rgba(139,0,0,0.5)',
            }}>{num}</div>
            <div style={{
              fontFamily: "'Rajdhani', sans-serif", fontWeight: 600,
              fontSize: '0.5rem', letterSpacing: '0.3em',
              color: 'rgba(153,27,27,0.8)', textTransform: 'uppercase', marginTop: 4,
            }}>{label}</div>
          </div>
        ))}
      </motion.div>

      {/* SCROLL CUE */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        style={{
          position: 'absolute', bottom: 60,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        }}
      >
        <span style={{
          fontFamily: "'Rajdhani', sans-serif",
          fontSize: '0.48rem', letterSpacing: '0.45em',
          color: 'rgba(255,255,255,0.22)', textTransform: 'uppercase',
        }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 1, height: 40,
            background: 'linear-gradient(to bottom, rgba(153,27,27,0.7), transparent)',
          }}
        />
      </motion.div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════
   MAIN EXPORT
══════════════════════════════════════════ */
export default function Hero() {
  const videoRef    = useRef(null)
  const sectionRef  = useRef(null)
  const [entered, setEntered] = useState(false)

  const handleEnter = useCallback(async () => {
    try {
      if (videoRef.current) {
        videoRef.current.muted  = false
        videoRef.current.volume = 0.75
        await videoRef.current.play()
      }
      setEntered(true)
    } catch (err) {
      setEntered(true)
    }
  }, [])

  useEffect(() => {
    if (!entered) return
    const observer = new IntersectionObserver(
      ([e]) => {
        if (!videoRef.current) return
        e.isIntersecting ? videoRef.current.play().catch(()=>{}) : videoRef.current.pause()
      },
      { threshold: 0.5 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [entered])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Rajdhani:wght@400;600;700&display=swap');

        @keyframes spin-cw  { to { transform: rotate(360deg);  } }
        @keyframes spin-ccw { to { transform: rotate(-360deg); } }

        .pain-shimmer {
          background: linear-gradient(105deg,
            #ffffff 0%, #fca5a5 20%, #ffffff 38%,
            #ef4444 50%, #ffffff 62%, #fca5a5 80%, #ffffff 100%);
          background-size: 250% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: pain-sh 5s linear infinite;
        }
        @keyframes pain-sh {
          0%   { background-position: -250% center; }
          100% { background-position:  250% center; }
        }

        /* vignette flicker on enter */
        @keyframes vignette-in {
          0%   { opacity: 0 }
          100% { opacity: 1 }
        }
      `}</style>

      <CursorAura active={entered} />

      <section
        ref={sectionRef}
        style={{ position: 'relative', height: '100svh', overflow: 'hidden', isolation: 'isolate' }}
      >
        {/* VIDEO */}
        <video
          ref={videoRef}
          src="/pain-video.mp4"
          loop playsInline preload="auto" muted
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.06)',
            filter: 'brightness(0.9) contrast(1.15) saturate(1.1)',
            zIndex: 1,
          }}
        />

        {/* DARK VIGNETTE */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 2,
          background: `
            radial-gradient(ellipse at center, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.55) 100%),
            linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, transparent 30%, transparent 60%, rgba(0,0,0,0.7) 100%)
          `,
          animation: entered ? 'vignette-in 1.5s ease forwards' : 'none',
        }} />

        {/* RED SCANLINE TEXTURE */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(139,0,0,0.025) 2px, rgba(139,0,0,0.025) 4px)',
        }} />

        {/* RAIN + EMBER CANVAS */}
        <ChakraCanvas active={entered} />

        {/* SCAN LINES */}
        <ScanLines />

        {/* SIDE BORDER ACCENTS */}
        {entered && <>
          <motion.div
            initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
            transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute', left: 0, top: 0, bottom: 0,
              width: 1, background: 'linear-gradient(to bottom, transparent, rgba(153,27,27,0.5), transparent)',
              zIndex: 10, transformOrigin: 'top',
            }}
          />
          <motion.div
            initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
            transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute', right: 0, top: 0, bottom: 0,
              width: 1, background: 'linear-gradient(to bottom, transparent, rgba(153,27,27,0.5), transparent)',
              zIndex: 10, transformOrigin: 'top',
            }}
          />
        </>}

        {/* HERO CONTENT */}
        <div style={{
          position: 'relative', zIndex: 20,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          height: '100%', padding: '0 24px',
        }}>
          <AnimatePresence mode="wait">
            {!entered
              ? <EnterScreen key="enter" onEnter={handleEnter} />
              : <HeroContent key="hero" />
            }
          </AnimatePresence>
        </div>

        {/* BOTTOM FADE */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 200,
          background: 'linear-gradient(to top, #000 0%, rgba(0,0,0,0.8) 40%, transparent 100%)',
          zIndex: 15, pointerEvents: 'none',
        }} />
      </section>
    </>
  )
}