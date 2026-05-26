import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect, useCallback } from 'react'

const headbands = [
  { src: '/headbands/leaf.png',  village: 'Konohagakure', symbol: '木', color: '#22c55e', glow: '34,197,94'  },
  { src: '/headbands/mist.png',  village: 'Kirigakure',   symbol: '霧', color: '#06b6d4', glow: '6,182,212'  },
  { src: '/headbands/sand.png',  village: 'Sunagakure',   symbol: '砂', color: '#f59e0b', glow: '245,158,11'  },
  { src: '/headbands/rain.png',  village: 'Amegakure',    symbol: '雨', color: '#818cf8', glow: '129,140,248' },
  { src: '/headbands/stone.png', village: 'Iwagakure',    symbol: '岩', color: '#78716c', glow: '120,113,108' },
  { src: '/headbands/cloud.png', village: 'Kumogakure',   symbol: '雲', color: '#e2e8f0', glow: '226,232,240' },
]

/* ── Particle canvas ── */
function ParticleField() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let W, H, particles, raf

    const resize = () => {
      W = canvas.width  = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
    }

    class Particle {
      constructor() { this.reset() }
      reset() {
        this.x  = Math.random() * W
        this.y  = Math.random() * H
        this.vx = (Math.random() - 0.5) * 0.3
        this.vy = -Math.random() * 0.6 - 0.1
        this.life   = Math.random()
        this.maxLife = 0.7 + Math.random() * 0.3
        this.size   = Math.random() * 1.5 + 0.4
        this.hue    = 0 + Math.random() * 20
      }
      update() {
        this.x   += this.vx
        this.y   += this.vy
        this.life += 0.003
        if (this.life > this.maxLife || this.y < 0) this.reset()
      }
      draw() {
        const alpha = Math.sin((this.life / this.maxLife) * Math.PI) * 0.6
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${this.hue},80%,65%,${alpha})`
        ctx.fill()
      }
    }

    resize()
    particles = Array.from({ length: 120 }, () => new Particle())
    window.addEventListener('resize', resize)

    const tick = () => {
      ctx.clearRect(0, 0, W, H)
      particles.forEach(p => { p.update(); p.draw() })
      raf = requestAnimationFrame(tick)
    }
    tick()

    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  )
}

/* ── Magnetic tilt card ── */
function HeadbandCard({ item, index }) {
  const cardRef  = useRef(null)
  const [hovered, setHovered]   = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [ripples, setRipples]   = useState([])

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springConfig = { stiffness: 150, damping: 20 }
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [12, -12]), springConfig)
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-12, 12]), springConfig)
  const glowX   = useTransform(rawX, [-0.5, 0.5], ['0%', '100%'])
  const glowY   = useTransform(rawY, [-0.5, 0.5], ['0%', '100%'])

  const handleMove = useCallback(e => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    rawX.set((e.clientX - rect.left) / rect.width  - 0.5)
    rawY.set((e.clientY - rect.top)  / rect.height - 0.5)
  }, [rawX, rawY])

  const handleLeave = useCallback(() => {
    rawX.set(0); rawY.set(0); setHovered(false)
  }, [rawX, rawY])

  const handleClick = useCallback(e => {
    const rect = cardRef.current?.getBoundingClientRect()
    const id   = Date.now()
    setRipples(r => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }])
    setTimeout(() => setRipples(r => r.filter(rp => rp.id !== id)), 700)
    setRevealed(true)
  }, [])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 80, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      onClick={handleClick}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 800,
      }}
      className="relative group aspect-square cursor-pointer select-none"
    >
      {/* OUTER GLOW RING */}
      <motion.div
        animate={{
          boxShadow: hovered
            ? `0 0 0 1px rgba(${item.glow},0.4), 0 0 60px rgba(${item.glow},0.25), 0 30px 80px rgba(0,0,0,0.6)`
            : `0 0 0 1px rgba(${item.glow},0.12), 0 20px 50px rgba(0,0,0,0.5)`,
        }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 rounded-[2rem]"
        style={{ zIndex: 0 }}
      />

      {/* CARD BODY */}
      <div
        className="relative w-full h-full rounded-[2rem] overflow-hidden"
        style={{ background: 'rgba(8,8,12,0.85)', backdropFilter: 'blur(20px)' }}
      >

        {/* ANIMATED GIF BG */}
        <div className="absolute inset-0">
          <img
            src="https://media.giphy.com/media/xT9IgzoKnwFNmISR8I/giphy.gif"
            alt=""
            className="w-full h-full object-cover"
            style={{
              opacity: hovered ? 0.18 : 0.08,
              scale: hovered ? 1.08 : 1.18,
              transition: 'opacity 0.7s ease, scale 4s ease',
              filter: `hue-rotate(${index * 30}deg)`,
            }}
          />
          <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.55)' }} />
        </div>

        {/* DYNAMIC SPOTLIGHT */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: useTransform(
              [glowX, glowY],
              ([x, y]) =>
                `radial-gradient(300px circle at ${x} ${y}, rgba(${item.glow},0.18) 0%, transparent 70%)`,
            ),
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.3s',
          }}
        />

        {/* SCAN LINE */}
        <motion.div
          className="absolute left-0 w-full pointer-events-none"
          style={{
            height: '1px',
            background: `linear-gradient(90deg, transparent, rgba(${item.glow},0.6), transparent)`,
          }}
          animate={{ top: hovered ? ['0%', '100%'] : '50%' }}
          transition={{ duration: 1.6, repeat: hovered ? Infinity : 0, ease: 'linear' }}
        />

        {/* SYMBOL WATERMARK */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ zIndex: 1 }}
        >
          <motion.span
            animate={{ opacity: hovered ? 0.06 : 0.04, scale: hovered ? 1.1 : 1 }}
            transition={{ duration: 0.6 }}
            style={{
              fontSize: 'clamp(5rem, 14vw, 9rem)',
              fontWeight: 900,
              color: item.color,
              fontFamily: 'serif',
              userSelect: 'none',
              lineHeight: 1,
            }}
          >
            {item.symbol}
          </motion.span>
        </div>

        {/* HEADBAND IMAGE */}
        <div className="absolute inset-0 flex items-center justify-center p-10" style={{ zIndex: 3 }}>
          <motion.img
            src={item.src}
            alt={item.village}
            animate={{
              y: [0, -10, 0],
              filter: hovered
                ? `drop-shadow(0 0 24px rgba(${item.glow},0.7)) drop-shadow(0 20px 40px rgba(${item.glow},0.4))`
                : `drop-shadow(0 20px 40px rgba(${item.glow},0.25))`,
            }}
            transition={{
              y: { duration: 3.5 + index * 0.4, repeat: Infinity, ease: 'easeInOut' },
              filter: { duration: 0.4 },
            }}
            className="w-full object-contain"
            style={{ translateZ: 30 }}
          />
        </div>

        {/* VILLAGE NAME REVEAL */}
        <AnimatePresence>
          {(hovered || revealed) && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-0 left-0 right-0 p-5"
              style={{ zIndex: 5 }}
            >
              <div
                style={{
                  background: 'rgba(0,0,0,0.7)',
                  backdropFilter: 'blur(12px)',
                  border: `1px solid rgba(${item.glow},0.25)`,
                  borderRadius: '1rem',
                  padding: '10px 16px',
                }}
              >
                <p style={{
                  fontSize: '0.6rem',
                  letterSpacing: '0.3em',
                  color: item.color,
                  textTransform: 'uppercase',
                  margin: 0,
                  fontWeight: 700,
                }}>Hidden Village</p>
                <p style={{
                  fontSize: '0.85rem',
                  color: 'rgba(255,255,255,0.9)',
                  margin: '2px 0 0',
                  fontWeight: 600,
                  letterSpacing: '0.04em',
                }}>{item.village}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CORNER ACCENTS */}
        {['tl','tr','bl','br'].map(c => (
          <motion.div
            key={c}
            animate={{ opacity: hovered ? 0.8 : 0.2, scale: hovered ? 1 : 0.8 }}
            transition={{ duration: 0.4 }}
            className="absolute"
            style={{
              width: 16, height: 16,
              top:    c.includes('t') ? 12 : 'auto',
              bottom: c.includes('b') ? 12 : 'auto',
              left:   c.includes('l') ? 12 : 'auto',
              right:  c.includes('r') ? 12 : 'auto',
              borderTop:    c.includes('t') ? `1.5px solid rgba(${item.glow},0.9)` : 'none',
              borderBottom: c.includes('b') ? `1.5px solid rgba(${item.glow},0.9)` : 'none',
              borderLeft:   c.includes('l') ? `1.5px solid rgba(${item.glow},0.9)` : 'none',
              borderRight:  c.includes('r') ? `1.5px solid rgba(${item.glow},0.9)` : 'none',
              borderRadius: c === 'tl' ? '4px 0 0 0' : c === 'tr' ? '0 4px 0 0' : c === 'bl' ? '0 0 0 4px' : '0 0 4px 0',
            }}
          />
        ))}

        {/* CLICK RIPPLES */}
        {ripples.map(rp => (
          <motion.div
            key={rp.id}
            className="absolute pointer-events-none rounded-full"
            style={{ left: rp.x, top: rp.y, translateX: '-50%', translateY: '-50%', zIndex: 6 }}
            initial={{ width: 0, height: 0, opacity: 0.6, border: `2px solid rgba(${item.glow},0.8)` }}
            animate={{ width: 200, height: 200, opacity: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          />
        ))}

        {/* LIGHT SHEEN */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 50%)',
            borderRadius: '2rem',
            zIndex: 4,
          }}
        />

      </div>
    </motion.div>
  )
}

/* ── Animated title letters ── */
function SplitTitle({ text }) {
  return (
    <span aria-label={text} style={{ display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 40, rotateX: -90 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'inline-block', transformOrigin: 'bottom' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  )
}

/* ── Main export ── */
export default function Headbands() {
  return (
    <section
      className="relative py-40 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 0%, #0f0005 0%, #000000 60%)',
        fontFamily: "'Rajdhani', 'Cinzel', sans-serif",
      }}
    >
      {/* Load Google Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Cinzel:wght@400;700;900&display=swap');
        @keyframes pulse-border {
          0%, 100% { opacity: 0.3; }
          50%       { opacity: 1;   }
        }
      `}</style>

      {/* PARTICLE FIELD */}
      <ParticleField />

      {/* BACKGROUND GRID */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(180,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(180,0,0,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)',
          zIndex: 0,
        }}
      />

      {/* RADIAL BLOOD GLOW */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(180,0,0,0.09) 0%, transparent 70%)',
          zIndex: 1,
        }}
      />

      {/* TOP FADE */}
      <div
        className="absolute top-0 left-0 w-full h-48 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, #000 0%, transparent 100%)', zIndex: 5 }}
      />

      {/* TITLE BLOCK */}
      <div className="relative text-center mb-24" style={{ zIndex: 10 }}>

        {/* EYEBROW WITH DASH LINES */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-4 mb-6"
        >
          <div style={{ height: 1, width: 60, background: 'linear-gradient(to left, #991b1b, transparent)' }} />
          <p style={{
            color: '#991b1b',
            letterSpacing: '0.55em',
            fontSize: '0.68rem',
            fontFamily: "'Rajdhani', sans-serif",
            fontWeight: 700,
            textTransform: 'uppercase',
            margin: 0,
          }}>
            Forbidden Relics
          </p>
          <div style={{ height: 1, width: 60, background: 'linear-gradient(to right, #991b1b, transparent)' }} />
        </motion.div>

        {/* MAIN TITLE */}
        <h2
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 'clamp(2.4rem, 7vw, 5.5rem)',
            fontWeight: 900,
            color: '#fff',
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            textTransform: 'uppercase',
            margin: '0 0 16px',
          }}
        >
          <SplitTitle text="Fallen Headbands" />
        </h2>

        {/* SUBTITLE */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, duration: 0.6 }}
          style={{
            color: 'rgba(255,255,255,0.3)',
            fontSize: '0.8rem',
            letterSpacing: '0.25em',
            fontFamily: "'Rajdhani', sans-serif",
            textTransform: 'uppercase',
          }}
        >
          Hover to awaken · Click to reveal
        </motion.p>

        {/* DECORATIVE RULE */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            height: 1,
            background: 'linear-gradient(to right, transparent, #7f1d1d, transparent)',
            marginTop: '2rem',
            maxWidth: 400,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        />
      </div>

      {/* GRID */}
      <div
        className="relative mx-auto px-6"
        style={{
          maxWidth: '80rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
          gap: '2rem',
          zIndex: 10,
        }}
      >
        {headbands.map((item, i) => (
          <HeadbandCard key={i} item={item} index={i} />
        ))}
      </div>

      {/* BOTTOM FADE */}
      <div
        className="absolute bottom-0 left-0 w-full h-48 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #000 0%, transparent 100%)', zIndex: 5 }}
      />

      {/* BOTTOM STAMP */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 1 }}
        className="relative text-center mt-20"
        style={{ zIndex: 10 }}
      >
        <span style={{
          fontSize: '0.6rem',
          letterSpacing: '0.5em',
          color: 'rgba(255,255,255,0.12)',
          fontFamily: "'Rajdhani', sans-serif",
          textTransform: 'uppercase',
        }}>
          ◆ &nbsp; Six Hidden Villages &nbsp; ◆
        </span>
      </motion.div>

    </section>
  )
}