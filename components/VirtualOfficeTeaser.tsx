'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Monitor, Users, Rocket, Target } from 'lucide-react'

const VirtualOfficeTeaser = () => {
  const sectionRef = useRef<HTMLDivElement>(null)

  const steps = [
    {
      icon: Monitor,
      title: "Virtual Workspace",
      description: "Experience a realistic office environment with your team",
      color: "from-blue-500 to-purple-500"
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Work together in real-time with built-in communication tools",
      color: "from-green-500 to-teal-500"
    },
    {
      icon: Rocket,
      title: "Project Execution",
      description: "Manage projects from ideation to delivery seamlessly",
      color: "from-red-500 to-pink-500"
    }
  ]

  return (
    <section ref={sectionRef} className="relative py-24 bg-brand-black">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-brand-red/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-brand-grayL/5 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left side - Text content */}
            <motion.div
              className="text-white"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Experience the Future of
                <span className="block text-gradient">Remote Work</span>
              </h2>
              
              <p className="text-xl text-white/80 mb-8 leading-relaxed">
                Our Virtual Model Office simulates real-world product development 
                environments, giving you hands-on experience with the tools and 
                workflows used by top tech companies.
              </p>
            </motion.div>

            {/* Right side - Steps sequence */}
            <div className="relative">
              <div className="space-y-8">
                {steps.map((step, index) => (
                  <motion.div
                    key={step.title}
                    className="group"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true, margin: "-50px" }}
                  >
                    <div className="flex items-start space-x-4 p-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        <step.icon className="w-6 h-6 text-white" />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-white mb-2">
                          {step.title}
                        </h3>
                        <p className="text-white/70 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Connection lines */}
              <div className="absolute left-6 top-16 bottom-16 w-px bg-gradient-to-b from-transparent via-brand-red/30 to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-16">
        <Link
          href="/contact"
          className="inline-flex items-center space-x-2 bg-brand-red text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors shadow-brand cursor-pointer z-50 relative"
          style={{ pointerEvents: 'auto' }}
        >
          <Target className="w-4 h-4" />
          <span>Start Your Journey</span>
        </Link>
      </div>
    </section>
  )
}

export default VirtualOfficeTeaser
