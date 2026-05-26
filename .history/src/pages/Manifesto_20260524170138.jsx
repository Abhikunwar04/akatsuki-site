import { motion } from 'framer-motion'

export default function Manifesto() {
  return (
    <section className="relative bg-[#050505] py-32 overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-red-950/10 blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center"
        >

          <p className="text-red-800 tracking-[0.5em] uppercase text-xs mb-6">
            Akatsuki Philosophy
          </p>

          <h2 className="text-4xl md:text-6xl font-black text-white uppercase leading-tight mb-10">
            This World Shall
            <br />
            Know Pain
          </h2>

          <p className="max-w-2xl mx-auto text-gray-500 leading-8 text-sm md:text-base">
            Pain is not suffering.
            Pain is understanding.
            Only through loss can humanity evolve beyond hatred and chaos.
          </p>

        </motion.div>

      </div>

    </section>
  )
}