'use client'

import React from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Target, Users, Award, Clock } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const AboutPage = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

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

      {/* Why Choose NextGen Product Labs */}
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
              Why Choose <span className="text-gradient">NextGen Product Labs</span> for Your IT Career?
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-brand-red rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Pioneering Organization</h3>
              <p className="text-white/70 leading-relaxed">
                Dedicated to transforming the landscape of IT product development and management education, 
                empowering aspiring tech professionals through innovative learning approaches.
              </p>
            </motion.div>

            <motion.div
              className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-brand-red rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Industry Experts</h3>
              <p className="text-white/70 leading-relaxed">
                Our team comprises industry experts with extensive experience in IT product management, 
                passionate about sharing insights and skills with the next generation of professionals.
              </p>
            </motion.div>

            <motion.div
              className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-brand-red rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Innovation Culture</h3>
              <p className="text-white/70 leading-relaxed">
                We foster a culture of innovation, empowering participants to think creatively and 
                approach problems with fresh perspectives in an inclusive learning environment.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Program */}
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
              Our <span className="text-gradient">Program</span>
            </h2>
            <p className="text-xl text-brand-grayM max-w-3xl mx-auto">
              A comprehensive 10-week immersive experience that combines theoretical learning with practical application
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-brand-black mb-6">
                Product Development and Management Program
              </h3>
              <p className="text-lg text-brand-grayM leading-relaxed mb-6">
                Our flagship program offers live interactive training sessions, project-based learning, 
                and mentorship from industry experts. This hands-on approach enables participants to gain 
                valuable insights into the complexities of product management and development.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-brand-red rounded-full"></div>
                  <span className="text-brand-grayM">Agile methodologies</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-brand-red rounded-full"></div>
                  <span className="text-brand-grayM">Product lifecycle management</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-brand-red rounded-full"></div>
                  <span className="text-brand-grayM">Business analysis</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-brand-red rounded-full"></div>
                  <span className="text-brand-grayM">UX design</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-brand-red rounded-full"></div>
                  <span className="text-brand-grayM">Data analysis</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-brand-red rounded-full"></div>
                  <span className="text-brand-grayM">Quality assurance processes</span>
                </div>
              </div>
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
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-brand-black mb-2">10-Week Immersive</h4>
                      <p className="text-brand-grayM">Comprehensive program designed for working professionals with flexible scheduling options.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-brand-red rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-brand-black mb-2">Live Interactive Sessions</h4>
                      <p className="text-brand-grayM">Real-time learning with industry experts and peer collaboration opportunities.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-brand-red rounded-lg flex items-center justify-center flex-shrink-0">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-brand-black mb-2">Project-Based Learning</h4>
                      <p className="text-brand-grayM">Work on real projects that challenge you to apply knowledge in practical settings.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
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
