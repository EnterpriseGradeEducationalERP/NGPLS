'use client'

import React from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Users, Target, Award, Clock, MapPin, Mail, Phone } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const AboutPage = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const timeline = [
    { year: '2020', title: 'Founded', description: 'NextGen Product Labs was established with a vision to bridge the gap between traditional education and industry needs.' },
    { year: '2021', title: 'First Cohort', description: 'Launched our inaugural Product Management program with 25 students and 5 industry partners.' },
    { year: '2022', title: 'Expansion', description: 'Added UX Design and Data Science programs, reaching 150+ students across all programs.' },
    { year: '2023', title: 'Virtual Office', description: 'Launched our innovative Virtual Model Office platform for remote collaboration.' },
    { year: '2024', title: '500+ Graduates', description: 'Celebrated our 500th graduate and achieved 95% placement rate across all programs.' },
    { year: '2025', title: 'Global Reach', description: 'Expanding to serve students worldwide with our proven methodology.' }
  ]

  const team = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Founder & CEO',
      bio: 'Former VP of Product at Google, PhD in Computer Science from Stanford.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      expertise: ['Product Strategy', 'User Research', 'Team Leadership']
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Head of UX Design',
      bio: '15+ years in UX design, previously led design teams at Netflix and Airbnb.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      expertise: ['UX Design', 'Design Systems', 'User Testing']
    },
    {
      name: 'Emily Watson',
      role: 'Head of Data Science',
      bio: 'Former Senior Data Scientist at Microsoft, specialized in machine learning and analytics.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      expertise: ['Machine Learning', 'Data Analytics', 'Statistical Modeling']
    }
  ]

  const values = [
    { icon: Target, title: 'Excellence', description: 'We maintain the highest standards in everything we do.' },
    { icon: Users, title: 'Collaboration', description: 'Success comes from working together and sharing knowledge.' },
    { icon: Award, title: 'Innovation', description: 'We constantly push boundaries to create better learning experiences.' },
    { icon: Clock, title: 'Commitment', description: 'We&apos;re dedicated to our students&apos; success from day one.' }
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
            About
            <span className="block text-gradient">NextGen Product Labs</span>
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            We&apos;re transforming how people learn product management, UX design, and data science 
            through immersive, industry-focused education that bridges the gap between theory and practice.
          </motion.p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-brand-off">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-8">
                Our Vision
              </h2>
              <p className="text-xl text-brand-grayM leading-relaxed mb-8">
                To become the world&apos;s leading platform for practical, industry-focused education 
                in product development, empowering the next generation of product leaders to 
                create meaningful impact in their organizations and communities.
              </p>
              
              <h3 className="text-2xl font-bold text-brand-black mb-4">
                Our Mission
              </h3>
              <p className="text-lg text-brand-grayM leading-relaxed">
                We bridge the gap between traditional education and industry needs by providing 
                hands-on, project-based learning experiences that prepare students for real-world 
                challenges and career success.
              </p>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-brand-grayL/50">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-brand-red rounded-lg flex items-center justify-center flex-shrink-0">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-brand-black mb-2">Industry Alignment</h4>
                      <p className="text-brand-grayM">Our curriculum is constantly updated based on industry feedback and emerging trends.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-brand-red rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-brand-black mb-2">Hands-on Learning</h4>
                      <p className="text-brand-grayM">Students work on real projects with actual companies and mentors.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-brand-red rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-brand-black mb-2">Proven Results</h4>
                      <p className="text-brand-grayM">95% placement rate with graduates working at top tech companies.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-brand-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Journey
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              From a small startup to a leading educational platform, here&apos;s how we&apos;ve grown 
              and evolved over the years.
            </p>
          </motion.div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-brand-red/30" />
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                    <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                      <div className="text-2xl font-bold text-brand-red mb-2">{item.year}</div>
                      <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                      <p className="text-white/70">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="w-8 h-8 bg-brand-red rounded-full border-4 border-brand-black relative z-10" />
                  
                  <div className="w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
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
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-brand-grayM max-w-3xl mx-auto">
              Industry veterans and education experts who are passionate about transforming 
              how people learn and grow in their careers.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                className="bg-white rounded-2xl p-8 shadow-xl border border-brand-grayL/50 hover:shadow-2xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-6"
                />
                
                <h3 className="text-2xl font-bold text-brand-black text-center mb-2">
                  {member.name}
                </h3>
                
                <p className="text-brand-red font-semibold text-center mb-4">
                  {member.role}
                </p>
                
                <p className="text-brand-grayM text-center mb-6 leading-relaxed">
                  {member.bio}
                </p>
                
                <div className="space-y-2">
                  {member.expertise.map((skill) => (
                    <div key={skill} className="text-sm text-brand-grayM text-center">
                      • {skill}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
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
              Our Core Values
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              These principles guide everything we do and shape the culture of our organization.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-brand-red rounded-2xl flex items-center justify-center mx-auto mb-6">
                  {React.createElement(value.icon, { className: "w-8 h-8 text-white" })}
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-4">
                  {value.title}
                </h3>
                
                <p className="text-white/70 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-brand-off">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6">
              Ready to Join Us?
            </h2>
            <p className="text-xl text-brand-grayM mb-8 max-w-2xl mx-auto">
              Whether you&apos;re a student looking to advance your career or a company 
              interested in partnering with us, we&apos;d love to hear from you.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a
                href="/contact"
                className="bg-brand-red text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-600 transition-colors"
              >
                Get in Touch
              </a>
              
              <a
                href="/programs"
                className="bg-white text-brand-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors border border-brand-grayL/50"
              >
                Explore Programs
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
