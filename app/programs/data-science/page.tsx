'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Clock, Users, TrendingUp, Database, BarChart3, Star, Zap } from 'lucide-react'
import Link from 'next/link'

const DataScience = () => {
  const [activeTab, setActiveTab] = useState('overview')

  const curriculum = [
    {
      week: 1,
      title: 'Data Fundamentals & Python',
      topics: ['Data types & structures', 'Python programming basics', 'Data manipulation with pandas', 'Statistical concepts']
    },
    {
      week: 2,
      title: 'Data Analysis & Visualization',
      topics: ['Exploratory data analysis', 'Data visualization with matplotlib', 'Statistical analysis', 'Hypothesis testing']
    },
    {
      week: 3,
      title: 'Machine Learning Basics',
      topics: ['Supervised learning algorithms', 'Model training & validation', 'Feature engineering', 'Model evaluation metrics']
    },
    {
      week: 4,
      title: 'Advanced ML & Deep Learning',
      topics: ['Neural networks', 'Deep learning frameworks', 'Natural language processing', 'Computer vision basics']
    },
    {
      week: 5,
      title: 'Big Data & Cloud Computing',
      topics: ['Big data technologies', 'Cloud platforms (AWS/Azure)', 'Distributed computing', 'Data pipelines']
    },
    {
      week: 6,
      title: 'Real-world Projects & Deployment',
      topics: ['End-to-end project development', 'Model deployment', 'Production systems', 'Portfolio building']
    }
  ]

  const outcomes = [
    'Master Python for data analysis',
    'Build and deploy ML models',
    'Create compelling data visualizations',
    'Solve real-world business problems',
    'Work with big data technologies',
    'Develop a professional portfolio'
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
            Data Science
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Master the art of data analysis, machine learning, and AI. 
            Learn to extract insights from data and build intelligent systems that drive business decisions.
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
              <div className="text-3xl font-bold text-brand-red mb-2">10 Students</div>
              <div className="text-gray-300">Per Cohort</div>
            </motion.div>
            <motion.div 
              className="text-center p-8 bg-white/5 rounded-2xl border border-white/10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <TrendingUp className="w-12 h-12 text-brand-red mx-auto mb-4" />
              <div className="text-3xl font-bold text-brand-red mb-2">92%</div>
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
                  Our Data Science program equips you with the skills to analyze complex data, 
                  build machine learning models, and create AI-powered solutions. You&apos;ll learn 
                  Python, statistics, ML algorithms, and real-world project development.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <h4 className="text-xl font-semibold mb-3 text-brand-red">What You&apos;ll Learn</h4>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />Python programming & data manipulation</li>
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />Statistical analysis & visualization</li>
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />Machine learning algorithms</li>
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />Deep learning & AI applications</li>
                    </ul>
                  </div>
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <h4 className="text-xl font-semibold mb-3 text-brand-red">Who It&apos;s For</h4>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />Aspiring data scientists</li>
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />Software engineers</li>
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />Business analysts</li>
                      <li className="flex items-center"><CheckCircle className="w-5 h-5 text-brand-red mr-2" />STEM graduates</li>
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
                    <Database className="w-16 h-16 text-brand-red mx-auto mb-4" />
                    <h4 className="text-xl font-semibold mb-3">Data Scientist</h4>
                    <p className="text-gray-300 mb-4">Build ML models and analyze complex data</p>
                    <div className="text-brand-red font-semibold">$100K - $180K</div>
                  </div>
                  <div className="bg-white/5 p-8 rounded-xl border border-white/10">
                    <BarChart3 className="w-16 h-16 text-brand-red mx-auto mb-4" />
                    <h4 className="text-xl font-semibold mb-3">Machine Learning Engineer</h4>
                    <p className="text-gray-300 mb-4">Deploy and scale ML systems</p>
                    <div className="text-brand-red font-semibold">$120K - $200K</div>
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
            Ready to Master Data Science & AI?
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Join our next cohort and start building intelligent systems that transform businesses.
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

export default DataScience
