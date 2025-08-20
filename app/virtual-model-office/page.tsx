'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { ArrowRight, Monitor, Users, Rocket, Target, Play, CheckCircle, Star, Zap, Globe, Shield, Clock } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

gsap.registerPlugin(ScrollTrigger)

const VirtualModelOfficePage = () => {
  const [activeFeature, setActiveFeature] = useState(0)
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    {
      icon: Monitor,
      title: "Virtual Workspace",
      description: "Experience a realistic office environment with your team, complete with meeting rooms, project boards, and collaboration spaces.",
      benefits: ["HD video conferencing", "Screen sharing", "Virtual whiteboards", "File collaboration"]
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Work together in real-time with built-in communication tools, project management, and seamless file sharing.",
      benefits: ["Real-time chat", "Project tracking", "Task management", "Team calendars"]
    },
    {
      icon: Rocket,
      title: "Project Execution",
      description: "Manage projects from ideation to delivery seamlessly with integrated tools and workflows.",
      benefits: ["Agile boards", "Timeline management", "Resource allocation", "Progress tracking"]
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Access your virtual office from anywhere in the world, 24/7, with secure cloud-based infrastructure.",
      benefits: ["Cross-platform support", "Offline sync", "Mobile access", "Secure connections"]
    }
  ]

  const testimonials = [
    {
      name: "Alex Thompson",
      role: "Product Manager",
      company: "TechCorp",
      quote: "The Virtual Model Office made remote collaboration feel natural. Our team productivity increased by 40%.",
      rating: 5
    },
    {
      name: "Maria Garcia",
      role: "UX Designer",
      company: "DesignHub",
      quote: "Working in the virtual office was seamless. The tools and interface are intuitive and powerful.",
      rating: 5
    },
    {
      name: "David Kim",
      role: "Data Scientist",
      company: "DataFlow",
      quote: "The platform exceeded our expectations. It's like having a real office, but better.",
      rating: 5
    }
  ]

  useEffect(() => {
    if (!isInView) return

    // Animate feature cards
    gsap.from('.feature-card', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.features-section',
        start: 'top 80%'
      }
    })

    // Animate stats
    gsap.to('.stat-number', {
      duration: 2,
      ease: 'power2.out',
      onUpdate: function() {
        const target = this.targets()[0]
        const endValue = parseInt(target.dataset.target || '0')
        const currentValue = Math.floor(endValue * this.progress())
        target.textContent = currentValue.toLocaleString()
      },
      scrollTrigger: {
        trigger: '.stats-section',
        start: 'top 80%'
      }
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [isInView])

  return (
    <>
      <Header />
      <div className="min-h-screen bg-brand-black">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-64 h-64 bg-brand-red/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-80 h-80 bg-brand-grayL/5 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1
              className="text-5xl md:text-7xl font-bold text-white mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Virtual Model Office
            </motion.h1>
            
            <motion.p
              className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Experience the future of remote work with our immersive virtual office platform. 
              Collaborate, innovate, and succeed from anywhere in the world.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <button
                onClick={() => setIsVideoOpen(true)}
                className="group bg-brand-red text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-600 transition-all duration-300 flex items-center space-x-2 magnetic-button shadow-brand"
              >
                <Play className="w-5 h-5" />
                <span>Watch Demo</span>
              </button>
              
              <Link
                href="/contact"
                className="group bg-white/10 backdrop-blur-xl text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-all duration-300 flex items-center space-x-2 border border-white/20"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section ref={ref} className="py-24 bg-brand-off features-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6">
                Everything You Need to Succeed
              </h2>
              <p className="text-xl text-brand-grayM max-w-3xl mx-auto">
                Our Virtual Model Office provides all the tools and features you need to 
                collaborate effectively and deliver exceptional results.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              {/* Left side - Feature showcase */}
              <div className="space-y-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    className={`feature-card p-6 rounded-2xl transition-all duration-300 cursor-pointer ${
                      activeFeature === index 
                        ? 'bg-white shadow-xl border-2 border-brand-red/20' 
                        : 'bg-white/50 hover:bg-white/80'
                    }`}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    onClick={() => setActiveFeature(index)}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                        activeFeature === index ? 'bg-brand-red' : 'bg-brand-grayL'
                      }`}>
                        <feature.icon className={`w-6 h-6 ${
                          activeFeature === index ? 'text-white' : 'text-brand-grayM'
                        }`} />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className={`text-xl font-semibold mb-2 transition-colors ${
                          activeFeature === index ? 'text-brand-red' : 'text-brand-black'
                        }`}>
                          {feature.title}
                        </h3>
                        <p className="text-brand-grayM leading-relaxed mb-4">
                          {feature.description}
                        </p>
                        
                        <div className="grid grid-cols-2 gap-2">
                          {feature.benefits.map((benefit, idx) => (
                            <div key={idx} className="flex items-center space-x-2 text-sm">
                              <CheckCircle className="w-4 h-4 text-brand-red" />
                              <span className="text-brand-grayM">{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Right side - Interactive demo */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="bg-white rounded-2xl p-8 shadow-xl border border-brand-grayL/50">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-brand-black mb-2">
                      {features[activeFeature].title}
                    </h3>
                    <p className="text-brand-grayM">
                      {features[activeFeature].description}
                    </p>
                  </div>
                  
                  <div className="bg-brand-grayL/20 rounded-xl p-6 text-center">
                    <div className="w-16 h-16 bg-brand-red rounded-full flex items-center justify-center mx-auto mb-4">
                      {React.createElement(features[activeFeature].icon, { className: "w-8 h-8 text-white" })}
                    </div>
                    <p className="text-brand-grayM text-sm">
                      Interactive demo coming soon
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 bg-brand-black stats-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Platform Performance
              </h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto">
                See how our Virtual Model Office is transforming remote work for teams worldwide.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'Active Users', value: '10,000', suffix: '+' },
                { label: 'Countries', value: '45', suffix: '+' },
                { label: 'Uptime', value: '99.9', suffix: '%' },
                { label: 'Team Size', value: '500', suffix: '+' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-4xl md:text-5xl font-bold text-brand-red mb-2">
                    <span className="stat-number" data-target={stat.value}>0</span>
                    {stat.suffix}
                  </div>
                  <div className="text-white/70 text-lg">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-brand-off">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6">
                What Teams Are Saying
              </h2>
              <p className="text-xl text-brand-grayM max-w-3xl mx-auto">
                Hear from teams who have transformed their remote work experience with our platform.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  className="bg-white rounded-2xl p-8 shadow-lg border border-brand-grayL/50"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center space-x-2 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-brand-red fill-current" />
                    ))}
                  </div>
                  
                  <blockquote className="text-brand-black mb-6 leading-relaxed">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  
                  <div>
                    <h4 className="font-semibold text-brand-black text-lg">
                      {testimonial.name}
                    </h4>
                    <p className="text-brand-grayM">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-brand-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Transform Your Remote Work?
              </h2>
              <p className="text-xl text-white/80 mb-12 leading-relaxed">
                Join thousands of teams who are already working more effectively 
                with our Virtual Model Office platform.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Link
                  href="/contact"
                  className="group bg-brand-red text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-600 transition-all duration-300 flex items-center space-x-2 magnetic-button shadow-brand"
                >
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <button
                  onClick={() => setIsVideoOpen(true)}
                  className="group bg-white/10 backdrop-blur-xl text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-all duration-300 flex items-center space-x-2 border border-white/20"
                >
                  <Play className="w-5 h-5" />
                  <span>Watch Demo</span>
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Video Modal */}
        {isVideoOpen && (
          <motion.div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsVideoOpen(false)}
          >
            <motion.div
              className="relative max-w-4xl w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute -top-12 right-0 text-white text-2xl hover:text-brand-red transition-colors"
              >
                ✕
              </button>
              <div className="w-full aspect-video bg-brand-grayL/20 rounded-lg flex items-center justify-center">
                <div className="text-center text-white/70">
                  <Play className="w-16 h-16 mx-auto mb-4" />
                  <p>Demo video coming soon</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
      <Footer />
    </>
  )
}

export default VirtualModelOfficePage
