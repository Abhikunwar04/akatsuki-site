import Navbar from './Navbar'
import Hero from './Hero'
import Headbands from './Headbands'
import Manifesto from './Manifesto'
import Members from './Members'

export default function Home() {
  return (
    <main className="bg-black overflow-hidden">
       
      <Navbar />

      {/* HERO */}
      <Hero />

      <Headbands />

      {/* SEPARATOR */}
      <div className="h-px w-full bg-linear-to-r from-transparent via-red-900/40 to-transparent" />

      {/* MANIFESTO */}
      <Manifesto />

      {/* SEPARATOR */}
      <div className="h-px w-full bg-linear-to-r from-transparent via-red-900/40 to-transparent" />

      {/* MEMBERS */}
      <Members />

    </main>
  )
}