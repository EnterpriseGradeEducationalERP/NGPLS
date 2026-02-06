"use client"

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Star, Users, CheckCircle } from 'lucide-react'

interface ProgramHeroProps {
  title: string
  subtitle: string
  stats: {
    duration: string
    format: string
    rating: string
  }
}

const ProgramHero: React.FC<ProgramHeroProps> = ({ title, subtitle, stats }) => {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-red/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-brand-red/10 border border-brand-red/20 rounded-full px-4 py-1.5 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
              </span>
              <span className="text-sm font-semibold text-brand-red tracking-wide uppercase">New Cohort Starting Soon</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                {title}
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
              {subtitle}
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Link 
                href="/contact" 
                className="group bg-brand-red text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-brand-red/30 hover:bg-red-600 transition-all duration-300 flex items-center gap-2"
              >
                Apply Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a 
                href="#curriculum" 
                className="group px-8 py-4 rounded-xl font-bold text-lg border-2 border-gray-200 hover:border-brand-red/30 hover:bg-brand-red/5 transition-all duration-300 flex items-center gap-2"
              >
                Download Brochure
              </a>
            </div>

            <div className="flex items-center gap-8 text-sm font-medium text-gray-500 border-t border-gray-100 pt-6">
              <div className="flex items-center gap-2">
                <div className="bg-brand-red/10 p-2 rounded-lg">
                  <Star className="w-5 h-5 text-brand-red" />
                </div>
                <div>
                  <div className="text-gray-900 font-bold text-base">{stats.rating}</div>
                  <div>Rating</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-brand-red/10 p-2 rounded-lg">
                  <Users className="w-5 h-5 text-brand-red" />
                </div>
                <div>
                  <div className="text-gray-900 font-bold text-base">{stats.format}</div>
                  <div>Format</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-brand-red/10 p-2 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-brand-red" />
                </div>
                <div>
                  <div className="text-gray-900 font-bold text-base">{stats.duration}</div>
                  <div>Duration</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="relative hidden lg:block"
          >
            <div className="relative z-10 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-2 shadow-2xl rotate-3 hover:rotate-0 transition-all duration-500">
               <div className="bg-gray-900 rounded-2xl overflow-hidden aspect-[4/3] relative group">
                  <div className="absolute inset-0 bg-brand-red/20 group-hover:bg-transparent transition-colors duration-500" />
                  {/* Placeholder for program preview image/video */}
                  <div className="w-full h-full flex flex-col items-center justify-center text-white/50 space-y-4 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
                    <div className="absolute inset-0 bg-black/60" />
                    <div className="relative z-10 flex flex-col items-center">
                        <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mb-4 border border-white/20 group-hover:scale-110 transition-transform">
                            <span className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                        </div>
                        <span className="font-semibold tracking-wider uppercase text-sm">Watch Program Preview</span>
                    </div>
                  </div>
               </div>
            </div>
            
            {/* Decoration */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gray-100 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-red/20 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ProgramHero
