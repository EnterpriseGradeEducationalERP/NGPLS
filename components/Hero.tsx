'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import TextType from './TextType'

const Hero = () => {
  const ref = useRef(null)

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-black via-gray-900 to-brand-black py-20">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Animated background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse"></div>
        
        {/* Floating geometric shapes */}
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 border border-brand-red/20 rounded-full"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-40 right-32 w-24 h-24 border border-blue-400/20 rounded-lg"
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -180, -360],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-32 left-1/4 w-20 h-20 border border-green-400/20 transform rotate-45"
          animate={{ 
            scale: [1, 1.4, 1],
            rotate: [45, 225, 405],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black/80 via-transparent to-brand-black/80"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center w-full max-w-7xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8 py-16">
        {/* Trust Badges */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300">
            <div className="w-3 h-3 bg-brand-red rounded-full animate-pulse"></div>
            <span className="text-white font-medium text-sm">500+ Alumni</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white font-medium text-sm">95% Placement Rate</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300">
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
            <span className="text-white font-medium text-sm">Industry Partners</span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-white mb-12 leading-tight w-full"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          <div className="flex items-center justify-center w-full">
            <TextType 
              text={[
                "Empower Your Tech Career Today!",
                "Transform Your Future with NextGen",
                "Master Product Management Skills",
                "Build Your Dream Tech Career"
              ]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="|"
              className="bg-gradient-to-r from-brand-red via-red-500 to-red-400 bg-clip-text text-transparent whitespace-nowrap inline-block"
              variableSpeed={undefined}
              onSentenceComplete={undefined}
            />
          </div>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-lg md:text-xl lg:text-2xl text-gray-300 mb-16 max-w-5xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          NextGen Product Labs is dedicated to empowering aspiring professionals with the essential skills needed for a successful career in IT product management. Through specialised training, participants gain practical knowledge of key concepts such as product lifecycle, project management, data analytics, and agile methodologies.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <motion.a 
            href="/programs"
            className="group relative px-12 py-5 bg-gradient-to-r from-brand-red to-red-600 text-white font-bold text-xl rounded-2xl overflow-hidden shadow-2xl hover:shadow-red-500/30 transition-all duration-300 transform hover:scale-105"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10 flex items-center space-x-3">
              <span>Explore Programs</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.a>
          
          <motion.a 
            href="/contact"
            className="group px-12 py-5 bg-white/10 backdrop-blur-xl text-white font-bold text-xl rounded-2xl border-2 border-white/30 hover:border-white/50 hover:bg-white/20 transition-all duration-300 flex items-center space-x-3 shadow-2xl hover:shadow-white/20"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 group-hover:scale-110 transition-transform duration-300">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="m22 21-2-2"></path>
              <path d="m16 16 2 2"></path>
            </svg>
            <span>Join Now</span>
          </motion.a>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="text-center group">
            <motion.div 
              className="text-4xl md:text-5xl font-bold text-brand-red mb-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.2, duration: 0.6, type: "spring" }}
            >
              500+
            </motion.div>
            <div className="text-gray-400 font-medium">Graduates</div>
          </div>
          
          <div className="text-center group">
            <motion.div 
              className="text-4xl md:text-5xl font-bold text-green-400 mb-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.4, duration: 0.6, type: "spring" }}
            >
              95%
            </motion.div>
            <div className="text-gray-400 font-medium">Placement Rate</div>
          </div>
          
          <div className="text-center group">
            <motion.div 
              className="text-4xl md:text-5xl font-bold text-blue-400 mb-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.6, duration: 0.6, type: "spring" }}
            >
              4.9/5
            </motion.div>
            <div className="text-gray-400 font-medium">Student Rating</div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <motion.div
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-3 bg-white/60 rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
