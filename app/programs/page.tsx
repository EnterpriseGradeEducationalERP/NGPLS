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
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-brand-red/20 to-purple-500/20 text-white px-6 py-3 rounded-full text-sm font-medium mb-8 border border-white/10 backdrop-blur-sm">
              <div className="w-2 h-2 bg-brand-red rounded-full animate-pulse"></div>
              <span>Your Learning Journey</span>
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">
              Program <span className="text-gradient">Structure</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed">
              Your comprehensive 10-week journey to becoming a product management expert
            </p>
          </motion.div>
          
          {/* Enhanced Modern Card-Based Structure */}
          <div className="space-y-12">
            {/* Phase 1: Foundation & Requirements (Weeks 1-2) */}
            <motion.div
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-blue-400/20 rounded-full blur-xl group-hover:bg-blue-400/40 transition-all duration-500"></div>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-purple-400/20 rounded-full blur-xl group-hover:bg-purple-400/40 transition-all duration-500"></div>
              
              <div className="bg-gradient-to-br from-blue-500/30 via-blue-600/20 to-purple-500/30 backdrop-blur-xl rounded-3xl p-10 border border-blue-400/40 relative overflow-hidden shadow-2xl shadow-blue-500/10 group-hover:shadow-blue-500/20 transition-all duration-500">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 left-0 w-40 h-40 bg-blue-400 rounded-full blur-3xl animate-pulse"></div>
                  <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-400 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-500/25 group-hover:scale-110 transition-transform duration-500 relative">
                        <span className="text-white font-bold text-3xl">1-2</span>
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-blue-400 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-white mb-3">Foundation & Requirements</h3>
                        <p className="text-blue-200 text-lg">Building the Core Knowledge Foundation</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          <span className="text-blue-300 text-sm">Essential Skills & Knowledge</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold text-white mb-2">20%</div>
                      <div className="text-blue-200 text-sm font-medium">Complete</div>
                      {/* Progress Ring */}
                      <div className="w-16 h-16 relative mt-3">
                        <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
                          <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.2)" strokeWidth="4" fill="none"/>
                          <circle cx="32" cy="32" r="28" stroke="white" strokeWidth="4" fill="none" strokeDasharray="176" strokeDashoffset="141" className="transition-all duration-1000 ease-out"/>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Week 1 */}
                    <motion.div 
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 hover:border-blue-400/50 transition-all duration-300 group/week"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="w-4 h-4 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full animate-pulse group-hover/week:scale-125 transition-transform duration-300"></div>
                        <h4 className="text-xl font-bold text-white">Week 1: Foundation</h4>
                      </div>
                      <ul className="space-y-3">
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-blue-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Product Roles and Responsibilities</span>
                        </li>
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-blue-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Product Development Life Cycle</span>
                        </li>
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-blue-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Business Process Design</span>
                        </li>
                      </ul>
                    </motion.div>
                    
                    {/* Week 2 */}
                    <motion.div 
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 hover:border-purple-400/50 transition-all duration-300 group/week"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="w-4 h-4 bg-gradient-to-r from-purple-400 to-purple-500 rounded-full animate-pulse group-hover/week:scale-125 transition-transform duration-300"></div>
                        <h4 className="text-xl font-bold text-white">Week 2: Requirements</h4>
                      </div>
                      <ul className="space-y-3">
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-purple-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Business Requirements Analysis</span>
                        </li>
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-purple-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Requirements Documentation</span>
                        </li>
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-purple-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Business Domain Skills</span>
                        </li>
                      </ul>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Phase 2: Agile & Data (Weeks 3-4) */}
            <motion.div
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-red-400/20 rounded-full blur-xl group-hover:bg-red-400/40 transition-all duration-500"></div>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-purple-400/20 rounded-full blur-xl group-hover:bg-purple-400/40 transition-all duration-500"></div>
              
              <div className="bg-gradient-to-br from-red-500/30 via-red-600/20 to-purple-500/30 backdrop-blur-xl rounded-3xl p-10 border border-red-400/40 relative overflow-hidden shadow-2xl shadow-red-500/10 group-hover:shadow-red-500/20 transition-all duration-500">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 left-0 w-40 h-40 bg-red-400 rounded-full blur-3xl animate-pulse"></div>
                  <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-400 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-red-500 via-red-600 to-red-700 rounded-3xl flex items-center justify-center shadow-2xl shadow-red-500/25 group-hover:scale-110 transition-transform duration-500 relative">
                        <span className="text-white font-bold text-3xl">3-4</span>
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-red-400 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-white mb-3">Agile & Data</h3>
                        <p className="text-red-200 text-lg">Modern Development Practices & Analytics</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                          <span className="text-red-300 text-sm">Advanced Skills & Tools</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold text-white mb-2">40%</div>
                      <div className="text-red-200 text-sm font-medium">Complete</div>
                      {/* Progress Ring */}
                      <div className="w-16 h-16 relative mt-3">
                        <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
                          <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.2)" strokeWidth="4" fill="none"/>
                          <circle cx="32" cy="32" r="28" stroke="white" strokeWidth="4" fill="none" strokeDasharray="176" strokeDashoffset="106" className="transition-all duration-1000 ease-out"/>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-8 h-8 bg-red-500 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Week 3 */}
                    <motion.div 
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 hover:border-red-400/50 transition-all duration-300 group/week"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="w-4 h-4 bg-gradient-to-r from-red-400 to-red-500 rounded-full animate-pulse group-hover/week:scale-125 transition-transform duration-300"></div>
                        <h4 className="text-xl font-bold text-white">Week 3: Agile</h4>
                      </div>
                      <ul className="space-y-3">
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-red-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>SAFe Agile Methodology</span>
                        </li>
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-red-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Jira & Confluence Tools</span>
                        </li>
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-red-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>UX Design & Prototypes</span>
                        </li>
                      </ul>
                    </motion.div>
                    
                    {/* Week 4 */}
                    <motion.div 
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 hover:border-purple-400/50 transition-all duration-300 group/week"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="w-4 h-4 bg-gradient-to-r from-purple-400 to-purple-500 rounded-full animate-pulse group-hover/week:scale-125 transition-transform duration-300"></div>
                        <h4 className="text-xl font-bold text-white">Week 4: Data</h4>
                      </div>
                      <ul className="space-y-3">
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-purple-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Quality Assurance Process</span>
                        </li>
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-purple-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Vendor Communication</span>
                        </li>
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-purple-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Project Planning</span>
                        </li>
                      </ul>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Phase 3: Final Project (Weeks 6-10) */}
            <motion.div
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-orange-400/20 rounded-full blur-xl group-hover:bg-orange-400/40 transition-all duration-500"></div>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-yellow-400/20 rounded-full blur-xl group-hover:bg-yellow-400/40 transition-all duration-500"></div>
              
              <div className="bg-gradient-to-br from-orange-500/30 via-orange-600/20 to-yellow-500/30 backdrop-blur-xl rounded-3xl p-10 border border-orange-400/40 relative overflow-hidden shadow-2xl shadow-orange-500/10 group-hover:shadow-orange-500/20 transition-all duration-500">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 left-0 w-40 h-40 bg-orange-400 rounded-full blur-3xl animate-pulse"></div>
                  <div className="absolute bottom-0 right-0 w-48 h-48 bg-yellow-400 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-orange-500 via-orange-600 to-yellow-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-orange-500/25 group-hover:scale-110 transition-transform duration-500 relative">
                        <span className="text-white font-bold text-xl">6-10</span>
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-orange-400 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-white mb-3">Final Project</h3>
                        <p className="text-orange-200 text-lg">Real-World Application & Career Preparation</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                          <span className="text-orange-300 text-sm">Professional Excellence</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold text-white mb-2">100%</div>
                      <div className="text-orange-200 text-sm font-medium">Complete</div>
                      {/* Progress Ring */}
                      <div className="w-16 h-16 relative mt-3">
                        <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
                          <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.2)" strokeWidth="4" fill="none"/>
                          <circle cx="32" cy="32" r="28" stroke="white" strokeWidth="4" fill="none" strokeDasharray="176" strokeDashoffset="0" className="transition-all duration-1000 ease-out"/>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-8 h-8 bg-orange-500 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <motion.div 
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 hover:border-orange-400/50 transition-all duration-300 group/week"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="w-4 h-4 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full animate-pulse group-hover/week:scale-125 transition-transform duration-300"></div>
                        <h4 className="text-xl font-bold text-white">Project Work</h4>
                      </div>
                      <ul className="space-y-3">
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-orange-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Web Development</span>
                        </li>
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-orange-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Digital Solutions</span>
                        </li>
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-orange-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>AI Integration</span>
                        </li>
                      </ul>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 hover:border-yellow-400/50 transition-all duration-300 group/week"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="w-4 h-4 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full animate-pulse group-hover/week:scale-125 transition-transform duration-300"></div>
                        <h4 className="text-xl font-bold text-white">Presentation</h4>
                      </div>
                      <ul className="space-y-3">
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Product Demos</span>
                        </li>
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Project Submission</span>
                        </li>
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Review & Feedback</span>
                        </li>
                      </ul>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 hover:border-green-400/50 transition-all duration-300 group/week"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="w-4 h-4 bg-gradient-to-r from-green-400 to-green-500 rounded-full animate-pulse group-hover/week:scale-125 transition-transform duration-300"></div>
                        <h4 className="text-xl font-bold text-white">Career Prep</h4>
                      </div>
                      <ul className="space-y-3">
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-green-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Resume Building</span>
                        </li>
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-green-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Interview Prep</span>
                        </li>
                        <li className="flex items-center space-x-3 text-white/90 text-base group-hover/week:text-white transition-colors duration-300">
                          <div className="w-2 h-2 bg-green-400 rounded-full group-hover/week:scale-150 transition-transform duration-300"></div>
                          <span>Portfolio Creation</span>
                        </li>
                      </ul>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Enhanced Progress Overview */}
          <motion.div
            className="mt-20 text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center space-x-8 bg-gradient-to-r from-brand-red via-purple-500 to-orange-500 rounded-3xl p-10 shadow-2xl shadow-brand-red/25 border border-white/20 relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full blur-2xl"></div>
              </div>
              
              <div className="relative z-10">
                <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-2xl mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Award className="w-12 h-12 text-brand-red" />
                </div>
                <h3 className="text-4xl font-bold text-white mb-3">Program Completion</h3>
                <p className="text-white/90 text-xl mb-6">Certificate & Career Ready</p>
                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse mx-auto mb-2"></div>
                    <span className="text-white/90 text-sm font-medium">10 Weeks</span>
                  </div>
                  <div className="text-center">
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse mx-auto mb-2"></div>
                    <span className="text-white/90 text-sm font-medium">4 Phases</span>
                  </div>
                  <div className="text-center">
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse mx-auto mb-2"></div>
                    <span className="text-white/90 text-sm font-medium">100% Success</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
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
