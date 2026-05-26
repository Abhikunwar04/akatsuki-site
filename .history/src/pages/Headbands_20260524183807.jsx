import { motion } from 'framer-motion'

const headbands = [
  '/headbands/leaf.png',
  '/headbands/mist.png',
  '/headbands/sand.png',
  '/headbands/rain.png',
  '/headbands/stone.png',
  '/headbands/cloud.png'
]

export default function Headbands() {
  return (
    <section className="relative py-40 overflow-hidden bg-black">

      {/* BG GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(120,0,0,0.12),transparent_65%)]" />

      {/* TOP FADE */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-black to-transparent z-10" />

      {/* TITLE */}
      <div className="relative z-20 text-center mb-24">

        <p className="text-red-800 tracking-[0.6em] text-xs uppercase mb-5">
          Forbidden Relics
        </p>

        <h2 className="text-4xl md:text-6xl font-black uppercase text-white tracking-[-0.04em]">
          Fallen Headbands
        </h2>

      </div>

      {/* GRID */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-3 gap-12">

        {headbands.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              delay: i * 0.1
            }}
            whileHover={{
              rotateX: 10,
              rotateY: -10,
              scale: 1.05
            }}
            animate={{
              y: [0, -12, 0]
            }}
            style={{
              transformStyle: 'preserve-3d'
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="
              relative
              group
              aspect-square
              rounded-[2rem]
              border border-red-900/20
              bg-white/[0.03]
              backdrop-blur-xl
              overflow-hidden
              shadow-[0_20px_80px_rgba(0,0,0,0.45)]
            "
          >

            {/* RED GLOW */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-red-900/10" />
              
           {/* GIF BACKGROUND */}
<div className="absolute inset-0 overflow-hidden">

  <img
    src="https://media.https://media.giphy.com/media/xT9IgzoKnwFNmISR8I/giphy.gifgiphy.com/media/3ohzdIuqJoo8QdKlnW/giphy.gif"
    alt=""
    className="
      w-full
      h-full
      object-cover
      opacity-20
      scale-125
      group-hover:scale-110
      transition-transform
      duration-[4000ms]
    "
  />

  {/* DARK OVERLAY */}
  <div className="absolute inset-0 bg-black/55" />

</div>


            {/* IMAGE */}
            <div className="absolute inset-0 flex items-center justify-center p-10">

              <img
                src={item}
                alt=""
                className="
                  w-full
                  object-contain
                  drop-shadow-[0_20px_40px_rgba(180,0,0,0.35)]
                  group-hover:scale-110
                  transition-transform
                  duration-700
                "
              />

            </div>

            {/* LIGHT REFLECTION */}
            <div
              className="
                absolute
                inset-0
                bg-gradient-to-br
                from-white/10
                via-transparent
                to-transparent
                opacity-50
              "
            />

          </motion.div>
        ))}

      </div>

      {/* BOTTOM FADE */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black to-transparent z-10" />

    </section>
  )
}