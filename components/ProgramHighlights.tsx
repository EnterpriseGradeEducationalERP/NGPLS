'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import React, { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, Users, Target, Zap, Award } from 'lucide-react'

const ProgramHighlights = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const programs = [
    {
      title: "Product Management",
      description: "Master the art of product strategy, user research, and agile development methodologies.",
      duration: "12 weeks",
      level: "Intermediate",
      icon: Target,
      color: "from-red-500 to-pink-500",
      href: "/programs/product-management"
    },
    {
      title: "UX Design",
      description: "Learn user-centered design principles, prototyping, and design thinking frameworks.",
      duration: "10 weeks",
      level: "Beginner",
      icon: Users,
      color: "from-blue-500 to-purple-500",
      href: "/programs/ux-design"
    },
    {
      title: "Data Science",
      description: "Develop skills in data analysis, machine learning, and statistical modeling.",
      duration: "14 weeks",
      level: "Advanced",
      icon: Zap,
      color: "from-green-500 to-teal-500",
      href: "/programs/data-science"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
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
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6">What We Do</h2>
          <p className="text-xl text-brand-grayM max-w-3xl mx-auto">Our comprehensive programs are designed to give you the skills, experience, and network needed to excel in today&apos;s competitive tech industry.</p>
        </motion.div>

        {/* Program Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div 
            className="group relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-brand-grayL/50 card-hover h-full">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-8 h-8 text-white"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              </div>
              <h3 className="text-2xl font-bold text-brand-black mb-4 group-hover:text-brand-red transition-colors">Professional Skill Development</h3>
              <p className="text-brand-grayM mb-6 leading-relaxed">Through our real-world case studies and hands-on projects, participants will gain in-depth knowledge and practical skills in ideation, development, business analysis, product strategy, UX design, agile methodologies, and project management.</p>
            </div>
          </motion.div>
          <motion.div 
            className="group relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-brand-grayL/50 card-hover h-full">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-8 h-8 text-white"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
              </div>
              <h3 className="text-2xl font-bold text-brand-black mb-4 group-hover:text-brand-red transition-colors">Business Skill Development</h3>
              <p className="text-brand-grayM mb-6 leading-relaxed">Our program equips you with essential business skills tailored to sectors such as Credit cards, Banking, Personal Lines Insurance, and Healthcare. You will gain industry-specific knowledge and skills to effectively implement projects and drive success.</p>
            </div>
          </motion.div>
          <motion.div 
            className="group relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-brand-grayL/50 card-hover h-full">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-8 h-8 text-white"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>
              </div>
              <h3 className="text-2xl font-bold text-brand-black mb-4 group-hover:text-brand-red transition-colors">Virtual Model Office</h3>
              <p className="text-brand-grayM mb-6 leading-relaxed">Our Virtual Model Office offers a dynamic remote workplace experience, enabling you to learn and practice job duties and skills in a realistic setting. It enhances your productivity and proficiency, preparing you for success in a real-time work environment.</p>
            </div>
          </motion.div>
          <motion.div 
            className="group relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-brand-grayL/50 card-hover h-full">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-8 h-8 text-white"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
              </div>
              <h3 className="text-2xl font-bold text-brand-black mb-4 group-hover:text-brand-red transition-colors">Product Development & Management Training</h3>
              <p className="text-brand-grayM mb-6 leading-relaxed">Our comprehensive training program covers the end-to-end aspects of IT product development and management. It prepares you to successfully develop and manage innovative IT products from concept to market.</p>
            </div>
          </motion.div>
            <motion.div
              className="group relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-brand-grayL/50 card-hover h-full">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-8 h-8 text-white"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m22 21-2-2-2-2"/><path d="M16 16h.01"/></svg>
                </div>
              <h3 className="text-2xl font-bold text-brand-black mb-4 group-hover:text-brand-red transition-colors">Interpersonal & Leadership Skill Development</h3>
              <p className="text-brand-grayM mb-6 leading-relaxed">Our program enhances your interpersonal skills and leadership qualities, covering essential areas like effective communication, teamwork, problem-solving, and emotional intelligence. It empowers you to build strong relationships and lead with confidence in any professional setting.</p>
                </div>
          </motion.div>
          <motion.div 
            className="group relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-brand-grayL/50 card-hover h-full">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-8 h-8 text-white"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
              </div>
              <h3 className="text-2xl font-bold text-brand-black mb-4 group-hover:text-brand-red transition-colors">Career Advancement Opportunities</h3>
              <p className="text-brand-grayM mb-6 leading-relaxed">Our program equips you with essential business skills tailored to sectors such as Credit cards, Banking, Personal Lines Insurance, and Healthcare. You will gain industry-specific knowledge and skills to effectively implement projects and drive success.</p>
              </div>
            </motion.div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Link
            href="/programs"
            className="inline-flex items-center space-x-3 bg-brand-red text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-600 transition-colors magnetic-button shadow-brand"
          >
            <span>View All Programs</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default ProgramHighlights
