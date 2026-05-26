import Hero from './Hero'
import Members from './Members'

export default function Home() {
  return (
    <>
      <Hero />

      <div className="h-px w-full bg-gradient-to-r from-transparent via-red-900 to-transparent opacity-40" />

      <Members />
    </>
  )
}