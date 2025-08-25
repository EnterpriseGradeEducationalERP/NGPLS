'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { Star, Quote, Filter, ChevronLeft, ChevronRight } from 'lucide-react'

const TestimonialsSection = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [isScrolling, setIsScrolling] = useState(true)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      designation: "Senior Product Manager",
      company: "Google",
      review: "NextGen Product Labs transformed my career. The hands-on experience and industry connections I gained were invaluable.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      category: "product-management"
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      designation: "UX Design Lead",
      company: "Netflix",
      review: "The program exceeded my expectations. I learned practical skills that I use every day in my current role.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      category: "ux-design"
    },
    {
      id: 3,
      name: "Emily Watson",
      designation: "Data Scientist",
      company: "Microsoft",
      review: "The curriculum was perfectly aligned with industry needs. I landed my dream job within 3 months of graduating.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      category: "data-science"
    },
    {
      id: 4,
      name: "David Kim",
      designation: "Product Director",
      company: "Apple",
      review: "The mentorship and real-world project experience gave me the confidence to lead product teams.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      category: "product-management"
    },
    {
      id: 5,
      name: "Lisa Park",
      designation: "UX Researcher",
      company: "Airbnb",
      review: "The program's emphasis on user research and design thinking has been invaluable in my current role.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      category: "ux-design"
    },
    {
      id: 6,
      name: "Alex Thompson",
      designation: "Machine Learning Engineer",
      company: "Amazon",
      review: "The data science program gave me both theoretical knowledge and practical skills.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      category: "data-science"
    },
    {
      id: 7,
      name: "Priya Sharma",
      designation: "Product Manager",
      company: "Microsoft",
      review: "Excellent program that provided real-world insights and practical knowledge.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      category: "product-management"
    },
    {
      id: 8,
      name: "Rahul Kumar",
      designation: "UI/UX Designer",
      company: "Adobe",
      review: "The design program helped me understand user-centered design principles.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      category: "ux-design"
    },
    {
      id: 9,
      name: "Anjali Patel",
      designation: "Data Analyst",
      company: "IBM",
      review: "Comprehensive data science curriculum with hands-on projects.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      category: "data-science"
    },
    {
      id: 10,
      name: "Vikram Singh",
      designation: "Product Owner",
      company: "Oracle",
      review: "Great learning experience with industry experts and real projects.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      category: "product-management"
    },
    {
      id: 11,
      name: "Meera Reddy",
      designation: "UX Designer",
      company: "Samsung",
      review: "The program taught me user research and design thinking methodologies.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      category: "ux-design"
    },
    {
      id: 12,
      name: "Arjun Menon",
      designation: "ML Engineer",
      company: "Intel",
      review: "Excellent data science program with practical machine learning projects.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      category: "data-science"
    }
  ]

  const filters = [
    { id: 'all', label: 'All', count: testimonials.length },
    { id: 'product-management', label: 'Product Development', count: testimonials.filter(t => t.category === 'product-management').length },
    { id: 'ux-design', label: 'UI/UX Design', count: testimonials.filter(t => t.category === 'ux-design').length },
    { id: 'data-science', label: 'Data Science', count: testimonials.filter(t => t.category === 'data-science').length }
  ]

  const filteredTestimonials = testimonials.filter(testimonial => 
    activeFilter === 'all' || testimonial.category === activeFilter
  )

  // Pause scrolling on hover
  const handleMouseEnter = () => {
    if (activeFilter === 'all') {
      setIsScrolling(false)
    }
  }

  const handleMouseLeave = () => {
    if (activeFilter === 'all') {
      setIsScrolling(true)
    }
  }

  // Reset scrolling when filter changes
  useEffect(() => {
    setIsScrolling(activeFilter === 'all')
  }, [activeFilter])

  // Manual scroll controls
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -400, behavior: 'smooth' })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 400, behavior: 'smooth' })
    }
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

  const TestimonialCard = ({ testimonial }: { testimonial: any }) => (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-brand-grayL/50 hover:shadow-xl transition-all duration-300 w-80 flex-shrink-0 h-64 flex flex-col">
      <div className="flex items-start space-x-4 mb-4">
        <img 
          src={testimonial.image} 
          alt={testimonial.name} 
          className="w-16 h-16 rounded-full object-cover flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-1 mb-2">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-brand-red fill-current" />
            ))}
          </div>
          <h4 className="font-semibold text-brand-black text-sm">{testimonial.name}</h4>
          <p className="text-brand-grayM text-xs">{testimonial.designation}</p>
          <p className="text-brand-grayM text-xs">{testimonial.company}</p>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col">
        <blockquote className="text-brand-black leading-relaxed text-sm flex-1">
          "{testimonial.review}"
        </blockquote>
      </div>
    </div>
  )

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
          <p className="text-xl text-brand-grayM max-w-3xl mx-auto">
            Hear from our graduates and corporate clients about their experience with NextGen Product Labs.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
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

        {/* Testimonials Display */}
        {activeFilter === 'all' ? (
          // Scrolling testimonials for "All" category
          <div 
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* Scroll Controls */}
            <div className="flex justify-between items-center mb-6">
              <button
                onClick={scrollLeft}
                className="p-2 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 border border-brand-grayL/50"
              >
                <ChevronLeft className="w-6 h-6 text-brand-grayM" />
              </button>
              
              <div className="text-center text-sm text-brand-grayM">
                {isScrolling ? "🔄 Auto-scrolling" : "⏸️ Paused - Hover to pause"}
              </div>
              
              <button
                onClick={scrollRight}
                className="p-2 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 border border-brand-grayL/50"
              >
                <ChevronRight className="w-6 h-6 text-brand-grayM" />
              </button>
            </div>

            {/* Scrolling Container */}
            <div className="relative overflow-hidden">
              <div 
                ref={scrollContainerRef}
                className="flex space-x-6 pb-4"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                <style jsx>{`
                  div::-webkit-scrollbar {
                    display: none;
                  }
                `}</style>
                
                {/* Duplicate testimonials for seamless scrolling */}
                {[...filteredTestimonials, ...filteredTestimonials.slice(0, 4)].map((testimonial, index) => (
                  <motion.div
                    key={`${testimonial.id}-${index}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <TestimonialCard testimonial={testimonial} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Auto-scroll animation */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              animate={isScrolling ? { x: [0, -100, 0] } : { x: 0 }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              onAnimationComplete={() => {
                if (isScrolling && scrollContainerRef.current) {
                  scrollContainerRef.current.scrollBy({ left: 100, behavior: 'smooth' })
                }
              }}
            />
          </div>
        ) : (
          // Static grid for other categories
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredTestimonials.map((testimonial) => (
              <motion.div key={testimonial.id} variants={itemVariants}>
                <TestimonialCard testimonial={testimonial} />
              </motion.div>
            ))}
          </motion.div>
        )}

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
    </section>
  )
}

export default TestimonialsSection
