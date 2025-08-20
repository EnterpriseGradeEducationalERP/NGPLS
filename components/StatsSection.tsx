'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const StatsSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const stats = [
    { label: 'Graduates', value: '500', suffix: '+' },
    { label: 'Placement Rate', value: '95', suffix: '%' },
    { label: 'Industry Partners', value: '50', suffix: '+' },
    { label: 'Average Salary', value: '85', suffix: 'K' }
  ]

  const progressData = [
    { label: 'Product Management', percentage: 95 },
    { label: 'UX Design', percentage: 92 },
    { label: 'Data Science', percentage: 88 }
  ]

  return (
    <section ref={ref} className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            See the real results our programs deliver for students and the industry.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={stat.label} 
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-brand-red mb-2">
                <span>{stat.value}</span>
                {stat.suffix}
              </div>
              <div className="text-white/70 text-lg">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Progress Bars */}
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            Program Success Rates
          </h3>
          <div className="space-y-6">
            {progressData.map((item, index) => (
              <motion.div
                key={item.label}
                className="space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              >
                <div className="flex justify-between items-center">
                  <span className="text-white font-medium">{item.label}</span>
                  <span className="text-brand-red font-bold">{item.percentage}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-brand-red to-red-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${item.percentage}%` } : { width: 0 }}
                    transition={{ duration: 1.5, delay: 1 + index * 0.2, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default StatsSection
