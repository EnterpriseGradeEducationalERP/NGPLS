'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Lightbulb, Settings, Star, Briefcase, Users, Globe, RefreshCw, Puzzle, Mountain, Clock, Award } from 'lucide-react'

const ProgramsPage = () => {
  const keyFeatures = [
    {
      icon: Lightbulb,
      title: 'Interactive Training',
      description: 'NextGen Product Labs offers interactive training that prepares aspiring product managers for real-world challenges. Participants engage in live sessions with industry leaders, work on hands-on projects, and collaborate in a supportive environment. Continuous feedback ensures skill refinement, making complex concepts easy to understand and apply, ultimately equipping students with the tools necessary for success in the tech industry.'
    },
    {
      icon: Settings,
      title: 'Project-Based Learning',
      description: 'Project-Based Learning (PBL) at NextGen Product Labs equips aspiring product managers with practical skills through hands-on projects that simulate real-world challenges. Participants tackle complex problems, enhancing critical thinking and collaboration. This immersive approach fosters teamwork and continuous feedback, ensuring skill refinement and readiness for the tech industry. Experience learning that prepares you for success in product management!'
    },
    {
      icon: Star,
      title: 'Mentorship Program',
      description: 'The Mentorship Program at NextGen Product Labs empowers aspiring product managers through personalized guidance from seasoned industry professionals. Participants benefit from one-on-one mentorship, applying their knowledge through hands-on projects while receiving continuous feedback. This program also facilitates valuable networking opportunities, allowing mentees to connect with industry leaders and set achievable career goals for focused development and growth.'
    },
    {
      icon: Briefcase,
      title: 'Career Guidance',
      description: 'NextGen Product Labs offers comprehensive Career guidance to help aspiring product managers navigate their career paths effectively. Our program includes personalised coaching, resume and interview preparation, job placement assistance, and skill development workshops. Participants receive tailored advice from industry experts, enhancing their competitiveness in the job market while connecting them with valuable opportunities in the tech industry.'
    },
    {
      icon: Users,
      title: 'Job Placement Assistance',
      description: 'The program provides comprehensive support for resume building and interview preparation, helping participants connect with job opportunities at leading tech companies, ensuring they are well-prepared for successful career advancements.'
    },
    {
      icon: Globe,
      title: 'Real-World Simulations',
      description: 'The program provides comprehensive support for resume building and interview preparation, helping participants connect with job opportunities at leading tech companies and ensuring they are well-prepared for successful career advancements'
    }
  ]

  const learningOutcomes = [
    {
      icon: RefreshCw,
      title: 'Adaptability',
      description: 'Participants cultivate the agility to seamlessly navigate the dynamic and ever-evolving landscape of the modern workplace. They develop the resilience to adjust effectively to shifting industry demands, embracing change as an opportunity for growth and continuous learning.'
    },
    {
      icon: Puzzle,
      title: 'Problem-Solving Skills',
      description: 'The program fosters a deep understanding of critical thinking and analytical methodologies. Participants are equipped with the intellectual tools to dissect complex problems, identify root causes, and develop innovative and effective solutions.'
    },
    {
      icon: Mountain,
      title: 'Effective Challenge Management',
      description: 'The program equips graduates with the essential tools and strategies to navigate the inevitable challenges that arise in professional life. Participants learn to proactively identify potential obstacles, develop robust contingency plans, and effectively mitigate risks.'
    }
  ]

  const programStructure = [
    {
      week: 'week 1',
      topics: [
        'Product Roles and Responsibilities',
        'Product Development Life Cycle',
        'Business Process Design and Reengineering'
      ]
    },
    {
      week: 'week 2',
      topics: [
        'Business Requirements Elicitation, Analysis, and Management',
        'Product/Functional Requirements Documentation',
        'Business Domain Skills'
      ]
    },
    {
      week: 'week 3',
      topics: [
        'Product Development using SAFe Agile Methodology',
        'Agile tools Jira and Confluence',
        'Product Design and Architecture Runway',
        'UX Design and Prototypes'
      ]
    },
    {
      week: 'week 4',
      topics: [
        'Data Analysis and Mapping',
        'Request, Response and EDI transactions',
        'ETL and Reporting',
        'Structured Query Language (SQL)'
      ]
    },
    {
      week: 'week 5',
      topics: [
        'Quality Assurance Process',
        'Business Partners and Vendor Communication',
        'Project Work Planning and Delivery Schedule'
      ]
    },
    {
      week: 'weeks 6 TO 10',
      topics: [
        'Project Work and Assignments on Web, Digital, AI',
        'Product Demos',
        'Project Submission',
        'Review and Feedback',
        'Resume Building',
        'Interview Preparation'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-brand-red/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-brand-grayL/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
              <div className="w-2 h-2 bg-brand-red rounded-full animate-pulse"></div>
              <span className="text-white/90 text-sm font-medium">10-Week Immersive Program</span>
            </div>
          </motion.div>
          
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gradient">Product Development</span>
            <span className="block text-white">Program</span>
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Transform your career with our comprehensive 10-week immersive program designed to equip you with the skills and expertise required to excel in the tech industry.
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <a
              href="/contact"
              className="bg-brand-red text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-red-600 transition-all duration-300 hover:scale-105 shadow-lg shadow-brand-red/25"
            >
              Get Started Today
            </a>
            
            <a
              href="#program-structure"
              className="bg-white/10 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/30 backdrop-blur-sm"
            >
              View Curriculum
            </a>
          </motion.div>
        </div>
      </section>

      {/* Program at a Glance */}
      <section className="py-24 bg-brand-off relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-32 h-32 bg-brand-red/5 rounded-full blur-2xl" />
          <div className="absolute bottom-10 left-10 w-40 h-40 bg-brand-grayL/5 rounded-full blur-2xl" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center space-x-2 bg-brand-red/10 text-brand-red px-4 py-2 rounded-full text-sm font-medium mb-6">
              <div className="w-2 h-2 bg-brand-red rounded-full"></div>
              <span>Program Overview</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-8">
              Program at a Glance
            </h2>
            
            <div className="max-w-5xl mx-auto">
              <p className="text-lg md:text-xl text-brand-grayM leading-relaxed">
                NextGen Product Labs Product Development and Management Program is designed to equip aspiring IT professionals with the skills and expertise required to excel in the tech industry. This comprehensive 10-week immersive program combines live interactive training sessions, project-based learning, and expert mentorship to prepare participants for high-demand roles such as Product manager, Scrum master, Business analyst, and QA professional. Participants will gain hands-on experience through live project simulations, tackling industry-relevant challenges that foster critical thinking, innovation, and practical problem-solving skills. The program covers essential topics such as product life cycle management, agile methodologies, UX design, data analysis, and quality assurance. With personalised mentorship, career guidance, and training in tools like JIRA, SQL, and Microsoft 365, this program bridges the gap between academic learning and real-world industry practices, empowering participants to advance their careers and thrive in dynamic IT environments.
              </p>
            </div>
          </motion.div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              className="group bg-white rounded-3xl p-8 text-center shadow-xl border border-brand-grayL/30 overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="w-20 h-20 bg-gradient-to-br from-brand-red to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Clock className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-brand-red mb-3">10 Weeks</div>
              <div className="text-brand-grayM font-medium">Duration</div>
            </motion.div>
            
            <motion.div
              className="group bg-white rounded-3xl p-8 text-center shadow-xl border border-brand-grayL/30 overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="w-20 h-20 bg-gradient-to-br from-brand-red to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-brand-red mb-3">4 Roles</div>
              <div className="text-brand-grayM font-medium">Career Paths</div>
            </motion.div>
            
            <motion.div
              className="group bg-white rounded-3xl p-8 text-center shadow-xl border border-brand-grayL/30 overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="w-20 h-20 bg-gradient-to-br from-brand-red to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-brand-red mb-3">100%</div>
              <div className="text-brand-grayM font-medium">Hands-on</div>
            </motion.div>
            
            <motion.div
              className="group bg-white rounded-3xl p-8 text-center shadow-xl border border-brand-grayL/30 overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="w-20 h-20 bg-gradient-to-br from-brand-red to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Star className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-brand-red mb-3">Expert</div>
              <div className="text-brand-grayM font-medium">Mentorship</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-24 bg-brand-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-black to-gray-900"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-brand-red/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-brand-grayL/5 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <div className="w-2 h-2 bg-brand-red rounded-full"></div>
              <span>What Sets Us Apart</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
              KEY FEATURES
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Discover what makes our program unique and effective in transforming careers
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {keyFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="group bg-white rounded-3xl p-8 shadow-xl border border-brand-grayL/30 overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-500 relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-red to-red-600"></div>
                
                <div className="w-20 h-20 bg-gradient-to-br from-brand-red to-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {React.createElement(feature.icon, { className: "w-10 h-10 text-white" })}
                </div>
                  
                <h3 className="text-2xl font-bold text-brand-black mb-4">
                  {feature.title}
                </h3>
                
                <p className="text-brand-grayM leading-relaxed text-base">
                  {feature.description}
                </p>
                
                <div className="mt-6 pt-6 border-t border-brand-grayL/20">
                  <div className="flex items-center text-brand-red text-sm font-medium">
                    <span>Learn More</span>
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Outcomes */}
      <section className="py-24 bg-brand-off relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-64 h-64 bg-brand-red/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-brand-grayL/5 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center space-x-2 bg-brand-red/10 text-brand-red px-4 py-2 rounded-full text-sm font-medium mb-6">
              <div className="w-2 h-2 bg-brand-red rounded-full"></div>
              <span>Skills You&apos;ll Develop</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-8">
              Learning Outcomes
            </h2>
            <p className="text-xl text-brand-grayM max-w-3xl mx-auto">
              What you&apos;ll gain from our comprehensive program
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {learningOutcomes.map((outcome, index) => (
              <motion.div
                key={outcome.title}
                className="group bg-white rounded-3xl p-8 shadow-xl border border-brand-grayL/30 overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-500 relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-red to-red-600"></div>
                
                <div className="w-20 h-20 bg-gradient-to-br from-brand-red to-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {React.createElement(outcome.icon, { className: "w-10 h-10 text-white" })}
                </div>
                
                <h3 className="text-2xl font-bold text-brand-black mb-4">
                  {outcome.title}
                </h3>
                
                <p className="text-brand-grayM leading-relaxed text-base">
                  {outcome.description}
                </p>
                
                <div className="mt-6 pt-6 border-t border-brand-grayL/20">
                  <div className="flex items-center justify-between">
                    <span className="text-brand-red text-sm font-medium">Core Skill</span>
                    <div className="w-8 h-8 bg-brand-red/10 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Structure */}
      <section id="program-structure" className="py-24 bg-brand-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-black to-gray-900"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-brand-red/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-brand-grayL/5 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <div className="w-2 h-2 bg-brand-red rounded-full"></div>
              <span>Your Learning Journey</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Program Structure
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Your 10-week journey to becoming a product management expert
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programStructure.map((week, index) => (
              <motion.div
                key={week.week}
                className="group bg-white rounded-3xl p-8 shadow-xl border border-brand-grayL/30 overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-500 relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-red to-red-600"></div>
                
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-brand-red to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white font-bold text-2xl">{index + 1}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-brand-red">
                    {week.week}
                  </h3>
                </div>
                
                <ul className="space-y-4">
                  {week.topics.map((topic, idx) => (
                    <li key={idx} className="text-brand-grayM text-base flex items-start space-x-3">
                      <div className="w-3 h-3 bg-brand-red rounded-full mt-2 flex-shrink-0"></div>
                      <span className="leading-relaxed">{topic}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-6 pt-6 border-t border-brand-grayL/20">
                  <div className="flex items-center justify-between">
                    <span className="text-brand-red text-sm font-medium">Week {index + 1}</span>
                    <div className="w-8 h-8 bg-brand-red/10 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-brand-red to-red-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center space-x-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>Take the Next Step</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join our comprehensive 10-week program and transform your career in product management.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a
                href="/contact"
                className="group bg-white text-brand-red px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg relative overflow-hidden"
              >
                <span className="relative z-10">Enroll Now</span>
                <div className="absolute inset-0 bg-gradient-to-r from-brand-red to-red-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </a>
              
              <a
                href="/about"
                className="group bg-transparent text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-105 border-2 border-white relative overflow-hidden"
              >
                <span className="relative z-10">Learn More</span>
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>
            </div>
            
            <div className="mt-12 pt-8 border-t border-white/20">
              <p className="text-white/80 text-sm">
                Limited spots available for the next cohort • Join 500+ successful graduates
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ProgramsPage
