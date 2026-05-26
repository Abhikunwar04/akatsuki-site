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