'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const toggleVisibility = () => {
      // Show button when page is scrolled down 100vh (viewport height)
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 800
      const scrollPosition = 
        window.pageYOffset || 
        window.scrollY ||
        document.documentElement.scrollTop || 
        document.body.scrollTop || 
        0
      
      // Show button after scrolling 100vh (exactly at or after 100vh)
      const shouldShow = scrollPosition >= viewportHeight
      
      setIsVisible(shouldShow)
    }

    // Initial check
    toggleVisibility()

    // Add scroll listener
    window.addEventListener('scroll', toggleVisibility, { passive: true, capture: false })
    window.addEventListener('resize', toggleVisibility, { passive: true })

    // Also listen to scroll events on document
    document.addEventListener('scroll', toggleVisibility, { passive: true, capture: true })

    return () => {
      window.removeEventListener('scroll', toggleVisibility)
      window.removeEventListener('resize', toggleVisibility)
      document.removeEventListener('scroll', toggleVisibility)
    }
  }, [])

  const scrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Force scroll to top using multiple methods
    if (typeof window !== 'undefined') {
      // Method 1: Smooth scroll
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      })
      
      // Method 2: Also set scrollTop directly (backup)
      if (document.documentElement) {
        document.documentElement.scrollTop = 0
      }
      if (document.body) {
        document.body.scrollTop = 0
      }
      
      // Method 3: window.scroll as additional backup
      window.scroll(0, 0)
    }
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            scrollToTop(e)
          }}
          onMouseDown={(e) => {
            e.stopPropagation()
          }}
          type="button"
          className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-[9999] bg-gradient-to-br from-brand-red to-red-600 rounded-full flex items-center justify-center shadow-2xl shadow-brand-red/50 hover:shadow-brand-red/70 transition-all duration-300 group border-2 border-white/20 cursor-pointer select-none touch-manipulation"
          style={{ 
            width: '50px', 
            height: '50px',
            position: 'fixed',
            pointerEvents: 'auto',
            zIndex: 9999,
            WebkitTapHighlightColor: 'transparent',
            touchAction: 'manipulation'
          }}
          initial={{ opacity: 0, scale: 0, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0, x: 20 }}
          whileHover={{ scale: 1.15, boxShadow: '0 20px 40px rgba(254, 50, 49, 0.4)' }}
          whileTap={{ scale: 0.85, backgroundColor: '#dc2626' }}
          aria-label="Back to top"
        >
          <ArrowUp className="text-white" style={{ width: '24px', height: '24px' }} />
          
          {/* Tooltip */}
          <div className="hidden md:block absolute right-full mr-4 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            Back to top
            <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default BackToTop

