'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Clock, Users, TrendingUp, BookOpen, Briefcase, Star } from 'lucide-react'
import Link from 'next/link'

const ProductManagement = () => {
  const [activeTab, setActiveTab] = useState('overview')

  const curriculum = [
    {
      week: 1,
      title: 'Product Strategy & Vision',
      topics: ['Product vision development', 'Market research & analysis', 'User persona creation', 'Competitive analysis']
    },
    {
      week: 2,
      title: 'User Research & Insights',
      topics: ['User interviews & surveys', 'Data analysis & interpretation', 'User journey mapping', 'Pain point identification']
    },
    {
      week: 3,
      title: 'Product Design & Prototyping',
      topics: ['Wireframing & mockups', 'Prototype development', 'User testing methodologies', 'Design iteration']
    },
    {
      week: 4,
      title: 'Product Development',
      topics: ['Agile methodologies', 'Sprint planning & execution', 'Stakeholder management', 'Development collaboration']
    },
    {
      week: 5,
      title: 'Launch & Growth',
      topics: ['Go-to-market strategy', 'Launch planning & execution', 'Metrics & analytics', 'Growth strategies']
    },
    {
      week: 6,
      title: 'Product Management Tools',
      topics: ['Jira & project management', 'Analytics platforms', 'Design tools', 'Communication platforms']
    }
  ]

  const outcomes = [
    'Develop comprehensive product strategies',
    'Master user research and data analysis',
    'Create effective product roadmaps',
    'Lead cross-functional product teams',
    'Launch successful products to market',
    'Drive product growth and optimization'
  ]

  return (
    <div className="min-h-screen bg-brand-black text-white pt-20">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-brand-red to-red-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Product Management
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Master the art of product strategy, user research, and product development. 
            Learn to build products that users love and businesses value.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              href="/contact"
              className="inline-block bg-gradient-to-r from-brand-red to-red-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Enroll Now
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Program Stats */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-brand-black/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="text-center p-8 bg-white/5 rounded-2xl border border-white/10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Clock className="w-12 h-12 text-brand-red mx-auto mb-4" />
              <div className="text-3xl font-bold text-brand-red mb-2">6 Weeks</div>
              <div className="text-gray-300">Intensive Program</div>
            </motion.div>
            <motion.div 
              className="text-center p-8 bg-white/5 rounded-2xl border border-white/10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Users className="w-12 h-12 text-brand-red mx-auto mb-4" />
              <div className="text-3xl font-bold text-brand-red mb-2">15 Students</div>
              <div className="text-gray-300">Per Cohort</div>
            </motion.div>
            <motion.div 
              className="text-center p-8 bg-white/5 rounded-2xl border border-white/10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <TrendingUp className="w-12 h-12 text-brand-red mx-auto mb-4" />
              <div className="text-3xl font-bold text-brand-red mb-2">95%</div>
              <div className="text-gray-300">Success Rate</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center mb-12">
            {['overview', 'curriculum', 'outcomes', 'careers'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 mx-2 mb-4 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-brand-red text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="min-h-96">
            {activeTab === 'overview' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto text-center"
              >
                <h3 className="text-3xl font-bold mb-6">Program Overview</h3>
                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                  Our Product Management program is designed to transform you into a strategic product leader. 
                  You&apos;ll learn to identify market opportunities, conduct user research, develop product strategies, 
                  and lead cross-functional teams to bring successful products to market.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <h4 className="text-xl font-semibold mb-3 text-brand-red">What You&apos;ll Learn</h4>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />Product strategy development</li>
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />User research methodologies</li>
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />Data-driven decision making</li>
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />Cross-functional leadership</li>
                    </ul>
                  </div>
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <h4 className="text-xl font-semibold mb-3 text-brand-red">Who It&apos;s For</h4>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />Aspiring product managers</li>
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />Business professionals</li>
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />Designers & developers</li>
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />Entrepreneurs</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'curriculum' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-6xl mx-auto"
              >
                <h3 className="text-3xl font-bold mb-8 text-center">6-Week Curriculum</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {curriculum.map((week, index) => (
                    <motion.div
                      key={week.week}
                      className="bg-white/5 p-6 rounded-xl border border-white/10"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <div className="text-2xl font-bold text-brand-red mb-3">Week {week.week}</div>
                      <h4 className="text-lg font-semibold mb-4">{week.title}</h4>
                      <ul className="space-y-2 text-gray-300">
                        {week.topics.map((topic, topicIndex) => (
                          <li key={topicIndex} className="flex items-start">
                            <CheckCircle className="w-4 h-4 text-brand-red mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'outcomes' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto text-center"
              >
                <h3 className="text-3xl font-bold mb-8">Learning Outcomes</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {outcomes.map((outcome, index) => (
                    <motion.div
                      key={index}
                      className="bg-white/5 p-6 rounded-xl border border-white/10 text-left"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <div className="flex items-start">
                        <Star className="w-6 h-6 text-brand-red mr-3 mt-1 flex-shrink-0" />
                        <span className="text-lg">{outcome}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'careers' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto text-center"
              >
                <h3 className="text-3xl font-bold mb-8">Career Opportunities</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white/5 p-8 rounded-xl border border-white/10">
                    <Briefcase className="w-16 h-16 text-brand-red mx-auto mb-4" />
                    <h4 className="text-xl font-semibold mb-3">Product Manager</h4>
                    <p className="text-gray-300 mb-4">Lead product strategy and development teams</p>
                    <div className="text-brand-red font-semibold">$120K - $180K</div>
                  </div>
                  <div className="bg-white/5 p-8 rounded-xl border border-white/10">
                    <BookOpen className="w-16 h-16 text-brand-red mx-auto mb-4" />
                    <h4 className="text-xl font-semibold mb-3">Product Strategy Consultant</h4>
                    <p className="text-gray-300 mb-4">Advise companies on product strategy</p>
                    <div className="text-brand-red font-semibold">$100K - $160K</div>
                  </div>
                </div>
                <div className="mt-8">
                  <Link
                    href="/career-services"
                    className="inline-block bg-gradient-to-r from-brand-red to-red-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-red-600 hover:to-red-700 transition-all duration-300"
                  >
                    Explore Career Services
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-brand-red/20 to-red-600/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Ready to Launch Your Product Management Career?
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Join our next cohort and start building products that make a difference.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="bg-gradient-to-r from-brand-red to-red-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Enroll Now
            </Link>
            <Link
              href="/programs"
              className="bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-300 border border-white/20"
            >
              View All Programs
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ProductManagement
