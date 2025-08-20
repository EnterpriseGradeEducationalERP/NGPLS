'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, Star, Quote } from 'lucide-react'

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const [selectedVideo, setSelectedVideo] = useState('')
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Senior Product Manager",
      company: "Google",
      quote: "NextGen Product Labs transformed my career. The hands-on experience and industry connections I gained were invaluable.",
      rating: 5,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      name: "Marcus Rodriguez",
      role: "UX Design Lead",
      company: "Netflix",
      quote: "The program exceeded my expectations. I learned practical skills that I use every day in my current role.",
      rating: 5,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      name: "Emily Watson",
      role: "Data Scientist",
      company: "Microsoft",
      quote: "The curriculum was perfectly aligned with industry needs. I landed my dream job within 3 months of graduating.",
      rating: 5,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      name: "David Kim",
      role: "Product Director",
      company: "Apple",
      quote: "The mentorship and real-world project experience gave me the confidence to lead product teams.",
      rating: 5,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    }
  ]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const openVideo = (videoUrl: string) => {
    setSelectedVideo(videoUrl)
    setIsVideoOpen(true)
  }

  const closeVideo = () => {
    setIsVideoOpen(false)
    setSelectedVideo('')
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section ref={ref} className="py-24 bg-brand-off">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6">Testimonials</h2>
          <p className="text-xl text-brand-grayM max-w-3xl mx-auto">Hear from our graduates and corporate clients about their experience with NextGen Product Labs.</p>
        </motion.div>

        {/* Side-by-side testimonials layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Student Testimonials - Left Side */}
        <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-brand-black mb-4">Student Testimonials</h3>
              <p className="text-brand-grayM">Hear from our graduates who have transformed their careers</p>
            </div>
            
            {/* Scrolling Student Testimonials Container */}
            <div className="relative h-96 overflow-hidden">
          <motion.div
                className="space-y-6"
                animate={{ y: [0, -300, 0] }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                {/* First set of testimonials */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-brand-grayL/50">
                  <div className="flex items-start space-x-4">
                    <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Vivek R" className="w-16 h-16 rounded-full object-cover"/>
                    <div className="flex-1">
                      <div className="flex items-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-4 h-4 text-brand-red fill-current"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        ))}
                      </div>
                      <blockquote className="text-brand-black mb-4 leading-relaxed">&ldquo;The PDMP program at NextGen Product Labs was well-structured and informative, helping me build a strong foundation in product development.&rdquo;</blockquote>
                      <div>
                        <h4 className="font-semibold text-brand-black">Vivek R</h4>
                        <p className="text-brand-grayM text-sm">PDMP Graduate</p>
                      </div>
                    </div>
                  </div>
              </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border border-brand-grayL/50">
                  <div className="flex items-start space-x-4">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Priya K" className="w-16 h-16 rounded-full object-cover"/>
              <div className="flex-1">
                      <div className="flex items-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-4 h-4 text-brand-red fill-current"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        ))}
                      </div>
                      <blockquote className="text-brand-black mb-4 leading-relaxed">&ldquo;Highly recommended for anyone looking to understand product management. The course was detailed, engaging, and extremely useful!&rdquo;</blockquote>
                      <div>
                        <h4 className="font-semibold text-brand-black">Priya K</h4>
                        <p className="text-brand-grayM text-sm">Product Management Graduate</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border border-brand-grayL/50">
                  <div className="flex items-start space-x-4">
                    <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Sandeep B" className="w-16 h-16 rounded-full object-cover"/>
                    <div className="flex-1">
                      <div className="flex items-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-4 h-4 text-brand-red fill-current"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        ))}
                      </div>
                      <blockquote className="text-brand-black mb-4 leading-relaxed">&ldquo;NextGen Product Labs delivered exactly what I needed—clear, actionable knowledge on building and managing products effectively.&rdquo;</blockquote>
                      <div>
                        <h4 className="font-semibold text-brand-black">Sandeep B</h4>
                        <p className="text-brand-grayM text-sm">Product Development Graduate</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Duplicate testimonials for seamless loop */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-brand-grayL/50">
                  <div className="flex items-start space-x-4">
                    <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Vivek R" className="w-16 h-16 rounded-full object-cover"/>
                    <div className="flex-1">
                      <div className="flex items-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-4 h-4 text-brand-red fill-current"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        ))}
                      </div>
                      <blockquote className="text-brand-black mb-4 leading-relaxed">&ldquo;The PDMP program at NextGen Product Labs was well-structured and informative, helping me build a strong foundation in product development.&rdquo;</blockquote>
                      <div>
                        <h4 className="font-semibold text-brand-black">Vivek R</h4>
                        <p className="text-brand-grayM text-sm">PDMP Graduate</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-brand-grayL/50">
                  <div className="flex items-start space-x-4">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Priya K" className="w-16 h-16 rounded-full object-cover"/>
                    <div className="flex-1">
                      <div className="flex items-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-4 h-4 text-brand-red fill-current"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        ))}
                      </div>
                      <blockquote className="text-brand-black mb-4 leading-relaxed">&ldquo;Highly recommended for anyone looking to understand product management. The course was detailed, engaging, and extremely useful!&rdquo;</blockquote>
                  <div>
                        <h4 className="font-semibold text-brand-black">Priya K</h4>
                        <p className="text-brand-grayM text-sm">Product Management Graduate</p>
                      </div>
                    </div>
                  </div>
                  </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border border-brand-grayL/50">
                  <div className="flex items-start space-x-4">
                    <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Sandeep B" className="w-16 h-16 rounded-full object-cover"/>
                    <div className="flex-1">
                      <div className="flex items-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-4 h-4 text-brand-red fill-current"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        ))}
                      </div>
                      <blockquote className="text-brand-black mb-4 leading-relaxed">&ldquo;NextGen Product Labs delivered exactly what I needed—clear, actionable knowledge on building and managing products effectively.&rdquo;</blockquote>
                      <div>
                        <h4 className="font-semibold text-brand-black">Sandeep B</h4>
                        <p className="text-brand-grayM text-sm">Product Development Graduate</p>
                      </div>
                </div>
              </div>
            </div>
          </motion.div>
            </div>
          </motion.div>

          {/* Client Testimonials - Right Side */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-brand-black mb-4">Client Testimonials</h3>
              <p className="text-brand-grayM">See what our corporate clients say about our training programs</p>
            </div>
            
            {/* Scrolling Client Testimonials Container */}
            <div className="relative h-96 overflow-hidden">
              <motion.div
                className="space-y-6"
                animate={{ y: [0, 300, 0] }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                {/* First set of testimonials */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-brand-grayL/50">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-brand-red to-red-600 rounded-full flex items-center justify-center text-white font-bold text-lg">TT</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-4 h-4 text-brand-red fill-current"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        ))}
                      </div>
                      <blockquote className="text-brand-black mb-4 leading-relaxed">&ldquo;Thanks to NextGen Product Labs, our team now follows a structured approach to product management, resulting in better decision-making and execution.&rdquo;</blockquote>
                      <div>
                        <h4 className="font-semibold text-brand-black">Team TollyTale</h4>
                        <p className="text-brand-grayM text-sm">Corporate Client</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-brand-grayL/50">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">AB</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-4 h-4 text-brand-red fill-current"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        ))}
                      </div>
                      <blockquote className="text-brand-black mb-4 leading-relaxed">&ldquo;NextGen Product Labs provided exceptional training that equipped our team with the right tools and frameworks to build better products.&rdquo;</blockquote>
                      <div>
                        <h4 className="font-semibold text-brand-black">Team Ashbe</h4>
                        <p className="text-brand-grayM text-sm">Corporate Client</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-brand-grayL/50">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg">GM</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-4 h-4 text-brand-red fill-current"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        ))}
                      </div>
                      <blockquote className="text-brand-black mb-4 leading-relaxed">&ldquo;The corporate training from NextGen Product Labs helped us streamline our product development process and improve team collaboration.&rdquo;</blockquote>
                      <div>
                        <h4 className="font-semibold text-brand-black">Team GM IT</h4>
                        <p className="text-brand-grayM text-sm">Corporate Client</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Duplicate testimonials for seamless loop */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-brand-grayL/50">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-brand-red to-red-600 rounded-full flex items-center justify-center text-white font-bold text-lg">TT</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-4 h-4 text-brand-red fill-current"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        ))}
                      </div>
                      <blockquote className="text-brand-black mb-4 leading-relaxed">&ldquo;Thanks to NextGen Product Labs, our team now follows a structured approach to product management, resulting in better decision-making and execution.&rdquo;</blockquote>
                      <div>
                        <h4 className="font-semibold text-brand-black">Team TollyTale</h4>
                        <p className="text-brand-grayM text-sm">Corporate Client</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-brand-grayL/50">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">AB</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-4 h-4 text-brand-red fill-current"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        ))}
                      </div>
                      <blockquote className="text-brand-black mb-4 leading-relaxed">&ldquo;NextGen Product Labs provided exceptional training that equipped our team with the right tools and frameworks to build better products.&rdquo;</blockquote>
                      <div>
                        <h4 className="font-semibold text-brand-black">Team Ashbe</h4>
                        <p className="text-brand-grayM text-sm">Corporate Client</p>
                      </div>
                    </div>
                  </div>
            </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border border-brand-grayL/50">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg">GM</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-4 h-4 text-brand-red fill-current"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        ))}
                      </div>
                      <blockquote className="text-brand-black mb-4 leading-relaxed">&ldquo;The corporate training from NextGen Product Labs helped us streamline our product development process and improve team collaboration.&rdquo;</blockquote>
                      <div>
                        <h4 className="font-semibold text-brand-black">Team GM IT</h4>
                        <p className="text-brand-grayM text-sm">Corporate Client</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
          </div>
        </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            className="text-center"
            variants={itemVariants}
          >
            <div className="text-4xl font-bold text-brand-red mb-2">500+</div>
            <div className="text-brand-grayM">Graduates</div>
          </motion.div>
          <motion.div
            className="text-center"
            variants={itemVariants}
          >
            <div className="text-4xl font-bold text-brand-red mb-2">95%</div>
            <div className="text-brand-grayM">Placement Rate</div>
          </motion.div>
          <motion.div
            className="text-center"
            variants={itemVariants}
          >
            <div className="text-4xl font-bold text-brand-red mb-2">4.9/5</div>
            <div className="text-brand-grayM">Student Rating</div>
          </motion.div>
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeVideo}
          >
            <motion.div
              className="relative max-w-4xl w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <button
                onClick={closeVideo}
                className="absolute -top-12 right-0 text-white text-2xl hover:text-brand-red transition-colors"
              >
                ✕
              </button>
              <iframe
                src={selectedVideo}
                className="w-full aspect-video rounded-lg"
                title="Testimonial Video"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default TestimonialsSection
