'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Star } from 'lucide-react'

const FloatingCTA = () => {
  return (
    <motion.div
      className="fixed bottom-6 right-6 z-40"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.6 }}
    >
      <Link
        href="/contact"
        className="group bg-brand-red text-white px-6 py-4 rounded-full shadow-2xl hover:shadow-brand hover:scale-105 transition-all duration-300 flex items-center space-x-3 magnetic-button"
      >
        <Star className="w-5 h-5" />
        <span className="font-semibold">Enroll Now</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  )
}

export default FloatingCTA
