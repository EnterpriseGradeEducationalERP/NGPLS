'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Quote, Filter, Users, Award, TrendingUp } from 'lucide-react'

const TestimonialsPage = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedTestimonial, setSelectedTestimonial] = useState<any>(null)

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
      cohort: "Spring 2023",
      program: "Product Management",
      salaryIncrease: "45%",
      placementTime: "3 months"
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
      cohort: "Fall 2023",
      program: "UX Design",
      salaryIncrease: "52%",
      placementTime: "2 months"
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
      cohort: "Summer 2023",
      program: "Data Science",
      salaryIncrease: "38%",
      placementTime: "4 months"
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
      cohort: "Winter 2022",
      program: "Product Management",
      salaryIncrease: "41%",
      placementTime: "5 months"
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
      cohort: "Spring 2023",
      program: "UX Design",
      salaryIncrease: "48%",
      placementTime: "3 months"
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
      cohort: "Fall 2023",
      program: "Data Science",
      salaryIncrease: "55%",
      placementTime: "2 months"
    }
  ]

  const filters = [
    { id: 'all', label: 'All Programs', count: testimonials.length },
    { id: 'product-management', label: 'Product Management', count: testimonials.filter(t => t.program === 'Product Management').length },
    { id: 'ux-design', label: 'UX Design', count: testimonials.filter(t => t.program === 'UX Design').length },
    { id: 'data-science', label: 'Data Science', count: testimonials.filter(t => t.program === 'Data Science').length }
  ]

  const filteredTestimonials = testimonials.filter(testimonial => 
    activeFilter === 'all' || testimonial.program.toLowerCase().replace(' ', '-') === activeFilter
  )

  const stats = [
    { label: 'Graduates', value: '500+', icon: Users },
    { label: 'Placement Rate', value: '95%', icon: Award },
    { label: 'Avg. Salary Increase', value: '45%', icon: TrendingUp },
    { label: 'Avg. Time to Placement', value: '3.5 months', icon: TrendingUp }
  ]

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

      {/* Testimonials Grid */}
      <section className="py-24 bg-brand-off">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTestimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className="group bg-white rounded-3xl shadow-lg border border-brand-grayL/30 overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-500 cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => setSelectedTestimonial(testimonial)}
              >
                {/* Header with gradient background */}
                <div className="relative bg-gradient-to-br from-brand-red to-red-600 p-8 text-white">
                  <div className="absolute top-4 right-4">
                    <Quote className="w-8 h-8 text-white/30" />
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-20 h-20 rounded-full object-cover border-4 border-white/20"
                      />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-bold text-white text-xl mb-1">
                        {testimonial.name}
                      </h3>
                      <p className="text-white/90 font-medium">
                        {testimonial.role}
                      </p>
                      <p className="text-white/80 text-sm">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                  
                  {/* Rating */}
                  <div className="flex items-center space-x-1 mt-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-300 fill-current" />
                    ))}
                    <span className="text-white/80 text-sm ml-2">5.0</span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-8">
                  <blockquote className="text-brand-black text-lg leading-relaxed mb-6 italic font-medium">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  
                  {/* Program Info Cards */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-brand-grayL/20 rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-brand-red mb-1">{testimonial.salaryIncrease}</div>
                      <div className="text-sm text-brand-grayM">Salary Increase</div>
                    </div>
                    <div className="bg-brand-grayL/20 rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-brand-red mb-1">{testimonial.placementTime}</div>
                      <div className="text-sm text-brand-grayM">Time to Job</div>
                    </div>
                  </div>
                  
                  {/* Program Details */}
                  <div className="space-y-3 text-sm text-brand-grayM mb-6">
                    <div className="flex justify-between items-center py-2 border-b border-brand-grayL/20">
                      <span>Program:</span>
                      <span className="font-semibold text-brand-black">{testimonial.program}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-brand-grayL/20">
                      <span>Cohort:</span>
                      <span className="font-semibold text-brand-black">{testimonial.cohort}</span>
                    </div>
                  </div>
                  
                  {/* Success Badge */}
                  <div className="flex items-center justify-center">
                    <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Success Story</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Detail Modal */}
      {selectedTestimonial && (
        <motion.div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedTestimonial(null)}
        >
          <motion.div
            className="relative max-w-2xl w-full"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedTestimonial(null)}
              className="absolute -top-12 right-0 text-white text-2xl hover:text-brand-red transition-colors"
            >
              ✕
            </button>
            
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <div className="text-center mb-8">
                <img
                  src={selectedTestimonial.image}
                  alt={selectedTestimonial.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-brand-red/20"
                />
                <h3 className="text-3xl font-bold text-brand-black mb-2">
                  {selectedTestimonial.name}
                </h3>
                <p className="text-brand-red font-semibold text-lg mb-1">
                  {selectedTestimonial.role}
                </p>
                <p className="text-brand-grayM text-lg">
                  {selectedTestimonial.company}
                </p>
              </div>
              
              <div className="text-center mb-8">
                <Quote className="w-12 h-12 text-brand-red/30 mx-auto mb-4" />
                <blockquote className="text-brand-black text-xl leading-relaxed italic font-medium">
                  &ldquo;{selectedTestimonial.quote}&rdquo;
                </blockquote>
              </div>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-brand-grayL/20 rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-brand-red mb-2">{selectedTestimonial.salaryIncrease}</div>
                  <div className="text-brand-grayM font-medium">Salary Increase</div>
                </div>
                <div className="bg-brand-grayL/20 rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-brand-red mb-2">{selectedTestimonial.placementTime}</div>
                  <div className="text-brand-grayM font-medium">Time to Job</div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-brand-red/10 to-red-20 rounded-2xl p-6">
                <h4 className="font-bold text-brand-black mb-4 text-center">Program Details</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-brand-red/20">
                    <span className="text-brand-grayM">Program:</span>
                    <span className="font-semibold text-brand-black">{selectedTestimonial.program}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-brand-red/20">
                    <span className="text-brand-grayM">Cohort:</span>
                    <span className="font-semibold text-brand-black">{selectedTestimonial.cohort}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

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
