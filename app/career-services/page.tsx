'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { ArrowRight, Briefcase, Users, Target, Award, Star, CheckCircle, Calendar, MapPin, DollarSign, TrendingUp, BookOpen, UserCheck, Building } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

gsap.registerPlugin(ScrollTrigger)

const CareerServicesPage = () => {
  const [activeService, setActiveService] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const services = [
    {
      icon: Briefcase,
      title: "Job Placement",
      description: "Direct connections with top tech companies and startups looking for talent.",
      features: ["Resume optimization", "Interview preparation", "Salary negotiation", "Company introductions"]
    },
    {
      icon: Users,
      title: "Career Coaching",
      description: "One-on-one guidance from industry professionals and career experts.",
      features: ["Career path planning", "Skill gap analysis", "Personal branding", "Networking strategies"]
    },
    {
      icon: Target,
      title: "Interview Prep",
      description: "Comprehensive preparation for technical and behavioral interviews.",
      features: ["Mock interviews", "Technical challenges", "Behavioral questions", "Feedback sessions"]
    },
    {
      icon: Award,
      title: "Portfolio Building",
      description: "Help creating compelling portfolios that showcase your skills and projects.",
      features: ["Project documentation", "Case study writing", "Visual presentation", "GitHub optimization"]
    }
  ]

  const successStories = [
    {
      name: "Sarah Chen",
      role: "Senior Product Manager",
      company: "Google",
      salary: "$180K",
      timeline: "3 months",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Marcus Rodriguez",
      role: "UX Design Lead",
      company: "Netflix",
      salary: "$160K",
      timeline: "2 months",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Emily Watson",
      role: "Data Scientist",
      company: "Microsoft",
      salary: "$150K",
      timeline: "4 months",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    }
  ]

  const companies = [
    "Google", "Microsoft", "Apple", "Netflix", "Amazon", "Meta", "Salesforce", "Adobe",
    "Uber", "Airbnb", "Stripe", "Square", "Slack", "Zoom", "Shopify", "Twilio"
  ]

  useEffect(() => {
    if (!isInView) return

    // Animate service cards
    gsap.from('.service-card', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.services-section',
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
              Career Services
            </motion.h1>
            
            <motion.p
              className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Your success is our priority. We provide comprehensive career support to help you 
              land your dream job and accelerate your professional growth.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <Link
                href="/contact"
                className="group bg-brand-red text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-600 transition-all duration-300 flex items-center space-x-2 magnetic-button shadow-brand"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                href="/testimonials"
                className="group bg-white/10 backdrop-blur-xl text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-all duration-300 flex items-center space-x-2 border border-white/20"
              >
                <span>View Success Stories</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 bg-brand-off stats-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6">
                Proven Results
              </h2>
              <p className="text-xl text-brand-grayM max-w-3xl mx-auto">
                Our career services have helped hundreds of graduates achieve their professional goals.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'Placement Rate', value: '95', suffix: '%' },
                { label: 'Average Salary', value: '85', suffix: 'K' },
                { label: 'Time to Job', value: '3', suffix: ' months' },
                { label: 'Company Partners', value: '50', suffix: '+' }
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
                  <div className="text-brand-grayM text-lg">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section ref={ref} className="py-24 bg-brand-black services-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Comprehensive Career Support
              </h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto">
                From resume building to salary negotiation, we provide end-to-end career guidance 
                to ensure your success in the job market.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Left side - Service showcase */}
              <div className="space-y-8">
                {services.map((service, index) => (
                  <motion.div
                    key={service.title}
                    className={`service-card p-6 rounded-2xl transition-all duration-300 cursor-pointer ${
                      activeService === index 
                        ? 'bg-white/10 backdrop-blur-xl border-2 border-brand-red/20' 
                        : 'bg-white/5 hover:bg-white/10'
                    }`}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    onClick={() => setActiveService(index)}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                        activeService === index ? 'bg-brand-red' : 'bg-brand-grayL/20'
                      }`}>
                        <service.icon className={`w-6 h-6 ${
                          activeService === index ? 'text-white' : 'text-white/70'
                        }`} />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className={`text-xl font-semibold mb-2 transition-colors ${
                          activeService === index ? 'text-brand-red' : 'text-white'
                        }`}>
                          {service.title}
                        </h3>
                        <p className="text-white/70 leading-relaxed mb-4">
                          {service.description}
                        </p>
                        
                        <div className="grid grid-cols-1 gap-2">
                          {service.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center space-x-2 text-sm">
                              <CheckCircle className="w-4 h-4 text-brand-red" />
                              <span className="text-white/70">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Right side - Service details */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-brand-red rounded-full flex items-center justify-center mx-auto mb-4">
                      {React.createElement(services[activeService].icon, { className: "w-8 h-8 text-white" })}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {services[activeService].title}
                    </h3>
                    <p className="text-white/70">
                      {services[activeService].description}
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    {services[activeService].features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-brand-red flex-shrink-0" />
                        <span className="text-white/90">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Success Stories */}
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
                Success Stories
              </h2>
              <p className="text-xl text-brand-grayM max-w-3xl mx-auto">
                Real graduates who transformed their careers with our career services support.
              </p>
            </motion.div>

            <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch">
              {successStories.map((story, index) => (
                <motion.div
                  key={story.name}
                  className="bg-white rounded-2xl p-8 shadow-lg border border-brand-grayL/50 flex-1 min-w-0"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-brand-black text-lg">
                        {story.name}
                      </h4>
                      <p className="text-brand-grayM">
                        {story.role} at {story.company}
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-3 bg-brand-grayL/20 rounded-lg">
                      <div className="text-2xl font-bold text-brand-red">{story.salary}</div>
                      <div className="text-sm text-brand-grayM">Salary</div>
                    </div>
                    <div className="text-center p-3 bg-brand-grayL/20 rounded-lg">
                      <div className="text-2xl font-bold text-brand-red">{story.timeline}</div>
                      <div className="text-sm text-brand-grayM">Time to Job</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-brand-red fill-current" />
                    ))}
                    <span className="text-brand-grayM text-sm ml-2">5.0 rating</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Company Partners */}
        <section className="py-24 bg-brand-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Hiring Partners
              </h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto">
                We work with leading companies across the tech industry to connect our graduates 
                with exciting career opportunities.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {companies.map((company, index) => (
                <motion.div
                  key={company}
                  className="group flex items-center justify-center p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <div className="w-24 h-16 flex items-center justify-center">
                    <div className="w-full h-full bg-gradient-to-br from-brand-grayL/20 to-brand-grayM/20 rounded-lg flex items-center justify-center text-white font-bold text-sm group-hover:from-brand-red/20 group-hover:to-red-600/20 transition-all duration-300">
                      {company}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-brand-off">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6">
                Ready to Accelerate Your Career?
              </h2>
              <p className="text-xl text-brand-grayM mb-12 leading-relaxed">
                Join our career services program and get the support you need to land 
                your dream job in tech.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Link
                  href="/contact"
                  className="group bg-brand-red text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-600 transition-all duration-300 flex items-center space-x-2 magnetic-button shadow-brand"
                >
                  <span>Get Started Today</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link
                  href="/testimonials"
                  className="group bg-white/10 backdrop-blur-xl text-brand-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-all duration-300 flex items-center space-x-2 border border-brand-grayL"
                >
                  <span>View Success Stories</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}

export default CareerServicesPage
