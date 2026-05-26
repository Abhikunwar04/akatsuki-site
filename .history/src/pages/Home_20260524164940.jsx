import Hero from './Hero'
import Manifesto from './Manifesto'
import Members from './Members'

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />

     <div className="h-px w-full bg-linear-to-r from-transparent via-red-900 to-transparent opacity-40" />
      
      <Members />
    </>
  )
}