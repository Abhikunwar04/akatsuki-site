import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'

import Home from './pages/Home'

import './index.css'

export default function App() {

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.6 })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  return (
    <main className="bg-black overflow-x-hidden">
      <Home />
    </main>
  )
}