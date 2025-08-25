'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Star, Quote, Filter, Users, Award, TrendingUp, Pause, Play } from 'lucide-react'

const TestimonialsPage = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [isPaused, setIsPaused] = useState(false)
  const scrollContainer1Ref = useRef<HTMLDivElement>(null)
  const scrollContainer2Ref = useRef<HTMLDivElement>(null)

  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Senior Product Manager",
      company: "Google",
      quote: "NextGen Product Labs transformed my career. The hands-on experience and industry connections I gained were invaluable. Within 3 months of graduating, I landed my dream role at Google.",
      rating: 5,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      category: "product-management"
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      role: "UX Design Lead",
      company: "Netflix",
      quote: "The program exceeded my expectations. I learned practical skills that I use every day in my current role. The mentorship and real-world projects were game-changers.",
      rating: 5,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      category: "ux-design"
    },
    {
      id: 3,
      name: "Emily Watson",
      role: "Data Scientist",
      company: "Microsoft",
      quote: "The curriculum was perfectly aligned with industry needs. I landed my dream job within 3 months of graduating and the skills I learned are directly applicable to my work.",
      rating: 5,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      category: "data-science"
    },
    {
      id: 4,
      name: "David Kim",
      role: "Product Director",
      company: "Apple",
      quote: "The mentorship and real-world project experience gave me the confidence to lead product teams. The program's focus on practical application was exactly what I needed.",
      rating: 5,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      category: "product-management"
    },
    {
      id: 5,
      name: "Lisa Park",
      role: "UX Researcher",
      company: "Airbnb",
      quote: "The program's emphasis on user research and design thinking has been invaluable in my current role. I'm now leading research initiatives that impact millions of users.",
      rating: 5,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      category: "ux-design"
    },
    {
      id: 6,
      name: "Alex Thompson",
      role: "Machine Learning Engineer",
      company: "Amazon",
      quote: "The data science program gave me both theoretical knowledge and practical skills. I'm now working on cutting-edge ML projects that I never thought I'd be qualified for.",
      rating: 5,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      category: "data-science"
    },
    {
      id: 7,
      name: "Rachel Green",
      role: "Senior UX Designer",
      company: "Meta",
      quote: "The program's focus on user-centered design principles completely changed how I approach product development. I'm now leading design teams and mentoring junior designers.",
      rating: 5,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      category: "ux-design"
    },
    {
      id: 8,
      name: "Michael Brown",
      role: "Product Strategy Lead",
      company: "Salesforce",
      quote: "The strategic thinking and business acumen I developed through this program have been instrumental in my career growth. I'm now driving product strategy for enterprise solutions.",
      rating: 5,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      category: "product-management"
    }
  ]

  const filters = [
    { id: 'all', label: 'All Programs', count: testimonials.length },
    { id: 'product-management', label: 'Product Management', count: testimonials.filter(t => t.category === 'product-management').length },
    { id: 'ux-design', label: 'UX Design', count: testimonials.filter(t => t.category === 'ux-design').length },
    { id: 'data-science', label: 'Data Science', count: testimonials.filter(t => t.category === 'data-science').length }
  ]

  const filteredTestimonials = testimonials.filter(testimonial => 
    activeFilter === 'all' || testimonial.category === activeFilter
  )

  const stats = [
    { label: 'Graduates', value: '500+', icon: Users },
    { label: 'Placement Rate', value: '95%', icon: Award },
    { label: 'Avg. Salary Increase', value: '45%', icon: TrendingUp },
    { label: 'Avg. Time to Placement', value: '3.5 months', icon: TrendingUp }
  ]

  // Enhanced scroll control with hover pause
  const handleMouseEnter = () => setIsPaused(true)
  const handleMouseLeave = () => setIsPaused(false)

  // Auto-scroll animation with pause functionality
  useEffect(() => {
    const container1 = scrollContainer1Ref.current
    const container2 = scrollContainer2Ref.current
    
    if (!container1 || !container2) return

    let animationId: number
    let scrollPosition1 = 0
    let scrollPosition2 = 0

    const animate = () => {
      if (!isPaused) {
        // Row 1: Scroll to the right
        scrollPosition1 += 1
        if (scrollPosition1 >= container1.scrollWidth / 2) {
          scrollPosition1 = 0
        }
        container1.scrollLeft = scrollPosition1

        // Row 2: Scroll to the left
        scrollPosition2 -= 1
        if (scrollPosition2 <= -container2.scrollWidth / 2) {
          scrollPosition2 = 0
        }
        container2.scrollLeft = -scrollPosition2
      }

      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    return () => {
      if (animationId) cancelAnimationFrame(animationId)
    }
  }, [isPaused])

  return (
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
            Success<span className="text-gradient"> Stories</span>
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Hear from our graduates who have transformed their careers and are now 
            leading teams at the world&apos;s most innovative companies.
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-brand-off">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-brand-red rounded-2xl flex items-center justify-center mx-auto mb-4">
                  {React.createElement(stat.icon, { className: "w-8 h-8 text-white" })}
                </div>
                <div className="text-3xl font-bold text-brand-black mb-2">{stat.value}</div>
                <div className="text-brand-grayM">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-12 bg-brand-off border-t border-brand-grayL/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 ${
                  activeFilter === filter.id
                    ? 'bg-brand-red text-white shadow-brand'
                    : 'bg-white text-brand-grayM hover:bg-brand-grayL/50 border border-brand-grayL/50'
                }`}
              >
                <span>{filter.label}</span>
                <span className="bg-white/20 px-2 py-1 rounded-full text-sm">
                  {filter.count}
                </span>
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Auto-Scrolling Testimonials */}
      <section className="py-24 bg-brand-off">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeFilter === 'all' ? (
            <div className="space-y-12">
              {/* Scroll Control Indicator */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                  <div className={`w-3 h-3 rounded-full ${isPaused ? 'bg-yellow-400' : 'bg-green-400'}`} />
                  <span className="text-white/80 text-sm font-medium">
                    {isPaused ? 'Scrolling Paused' : 'Auto-scrolling'}
                  </span>
                  <button
                    onClick={() => setIsPaused(!isPaused)}
                    className="ml-2 p-1 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                  >
                    {isPaused ? (
                      <Play className="w-4 h-4 text-white" />
                    ) : (
                      <Pause className="w-4 h-4 text-white" />
                    )}
                  </button>
                </div>
              </div>

              {/* Row 1 - Enhanced scrolling testimonials */}
              <div 
                className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-white/5 to-white/10 p-1"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div 
                  ref={scrollContainer1Ref}
                  className="flex space-x-6 py-6 px-6 overflow-x-hidden scrollbar-hide"
                  style={{ scrollBehavior: 'smooth' }}
                >
                                     {/* Duplicate testimonials for seamless loop */}
                   {[...testimonials, ...testimonials, ...testimonials].map((testimonial, index) => (
                     <div key={`row1-${index}`} className="w-96 flex-shrink-0">
                       <div className="testimonial-card bg-white rounded-2xl p-6 shadow-xl border border-brand-grayL/20 hover:shadow-2xl hover:border-brand-red/30 transition-all duration-500 h-full transform hover:scale-105 hover:-translate-y-2">
                        <div className="flex items-start space-x-4">
                          <div className="relative">
                            <img 
                              src={testimonial.image} 
                              alt={testimonial.name} 
                              className="w-16 h-16 rounded-full object-cover flex-shrink-0 border-2 border-brand-red/20"
                            />
                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-brand-red rounded-full flex items-center justify-center">
                              <Quote className="w-3 h-3 text-white" />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-1 mb-3">
                              {[...Array(testimonial.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 text-brand-red fill-current" />
                              ))}
                            </div>
                            <blockquote className="text-brand-black mb-4 leading-relaxed text-sm font-medium">
                              &ldquo;{testimonial.quote}&rdquo;
                            </blockquote>
                            <div className="border-t border-brand-grayL/30 pt-3">
                              <h4 className="font-bold text-brand-black text-base">{testimonial.name}</h4>
                              <p className="text-brand-red font-semibold text-sm">{testimonial.role}</p>
                              <p className="text-brand-grayM text-xs">{testimonial.company}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Gradient fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-brand-off to-transparent pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-brand-off to-transparent pointer-events-none" />
              </div>

              {/* Row 2 - Enhanced scrolling testimonials (opposite direction) */}
              <div 
                className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-white/5 to-white/10 p-1"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div 
                  ref={scrollContainer2Ref}
                  className="flex space-x-6 py-6 px-6 overflow-x-hidden scrollbar-hide"
                  style={{ scrollBehavior: 'smooth' }}
                >
                                     {/* Duplicate testimonials for seamless loop */}
                   {[...testimonials.slice(2), ...testimonials, ...testimonials.slice(0, 2), ...testimonials].map((testimonial, index) => (
                     <div key={`row2-${index}`} className="w-96 flex-shrink-0">
                       <div className="testimonial-card bg-white rounded-2xl p-6 shadow-xl border border-brand-grayL/20 hover:shadow-2xl hover:border-brand-red/30 transition-all duration-500 h-full transform hover:scale-105 hover:-translate-y-2">
                        <div className="flex items-start space-x-4">
                          <div className="relative">
                            <img 
                              src={testimonial.image} 
                              alt={testimonial.name} 
                              className="w-16 h-16 rounded-full object-cover flex-shrink-0 border-2 border-brand-red/20"
                            />
                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-brand-red rounded-full flex items-center justify-center">
                              <Quote className="w-3 h-3 text-white" />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-1 mb-3">
                              {[...Array(testimonial.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 text-brand-red fill-current" />
                              ))}
                            </div>
                            <blockquote className="text-brand-black mb-4 leading-relaxed text-sm font-medium">
                              &ldquo;{testimonial.quote}&rdquo;
                            </blockquote>
                            <div className="border-t border-brand-grayL/30 pt-3">
                              <h4 className="font-bold text-brand-black text-base">{testimonial.name}</h4>
                              <p className="text-brand-red font-semibold text-sm">{testimonial.role}</p>
                              <p className="text-brand-grayM text-xs">{testimonial.company}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Gradient fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-brand-off to-transparent pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-brand-off to-transparent pointer-events-none" />
              </div>
            </div>
          ) : (
            // Static grid for other categories - Enhanced design
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredTestimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  className="testimonial-card bg-white rounded-2xl shadow-xl border border-brand-grayL/30 overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="relative">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-16 h-16 rounded-full object-cover border-2 border-brand-red/20"
                        />
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-brand-red rounded-full flex items-center justify-center">
                          <Quote className="w-3 h-3 text-white" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-1 mb-3">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-brand-red fill-current" />
                          ))}
                        </div>
                        <h3 className="font-bold text-brand-black text-lg mb-1">
                          {testimonial.name}
                        </h3>
                        <p className="text-brand-red font-semibold mb-1">
                          {testimonial.role}
                        </p>
                        <p className="text-brand-grayM text-sm mb-3">
                          {testimonial.company}
                        </p>
                        <blockquote className="text-brand-black text-sm leading-relaxed italic">
                          &ldquo;{testimonial.quote}&rdquo;
                        </blockquote>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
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
              Ready to Write Your Success Story?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Join our next cohort and become part of our growing network of successful 
              professionals leading the future of product development.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a
                href="/programs"
                className="bg-brand-red text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-600 transition-colors"
              >
                Explore Programs
              </a>
              
              <a
                href="/contact"
                className="bg-white text-brand-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
              >
                Talk to an Advisor
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default TestimonialsPage
