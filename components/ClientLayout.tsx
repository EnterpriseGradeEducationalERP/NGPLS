'use client'

import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  useEffect(() => {
    // Temporarily disabled Lenis smooth scrolling to fix scrolling issues
    // const lenis = new Lenis({ 
    //   duration: 0.8, 
    //   smoothWheel: true,
    //   lerp: 0.05,
    //   wheelMultiplier: 1,
    //   touchMultiplier: 1,
    //   infinite: false
    // })
    
    // const raf = (time: number) => {
    //   lenis.raf(time)
    //   requestAnimationFrame(raf)
    // }
    
    // requestAnimationFrame(raf)
    
    // return () => lenis.destroy()
  }, [])

  return <>{children}</>
}
