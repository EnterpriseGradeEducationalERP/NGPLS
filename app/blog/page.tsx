'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { Search, Filter, Download, Calendar, User, ArrowRight, BookOpen, Video, FileText, Star, Eye, Clock } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

gsap.registerPlugin(ScrollTrigger)

const BlogPage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [sortBy, setSortBy] = useState('Latest')
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const categories = ['All', 'Product Management', 'UX Design', 'Data Science', 'Career Tips', 'Industry News']

  const articles = [
    {
      id: 1,
      title: "The Future of Product Management in 2025",
      excerpt: "Discover the emerging trends and skills that will define product management in the coming year, from AI integration to remote team leadership.",
      category: "Product Management",
      author: "Dr. Sarah Chen",
      date: "Dec 15, 2024",
      readTime: "8 min read",
      views: "2.4K",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      featured: true
    },
    {
      id: 2,
      title: "UX Design Principles for Mobile-First Applications",
      excerpt: "Learn the essential UX design principles that ensure your mobile applications provide exceptional user experiences across all devices.",
      category: "UX Design",
      author: "Marcus Rodriguez",
      date: "Dec 12, 2024",
      readTime: "6 min read",
      views: "1.8K",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      featured: false
    },
    {
      id: 3,
      title: "Data Science Career Path: From Junior to Senior",
      excerpt: "Navigate your data science career progression with insights on skill development, project portfolio building, and industry networking.",
      category: "Career Tips",
      author: "Emily Watson",
      date: "Dec 10, 2024",
      readTime: "10 min read",
      views: "3.1K",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      featured: false
    },
    {
      id: 4,
      title: "Building Effective Product Teams in Remote Environments",
      excerpt: "Explore strategies for building and managing high-performing product teams in distributed work environments.",
      category: "Product Management",
      author: "David Kim",
      date: "Dec 8, 2024",
      readTime: "7 min read",
      views: "1.6K",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      featured: false
    },
    {
      id: 5,
      title: "The Impact of AI on User Experience Design",
      excerpt: "How artificial intelligence is transforming UX design processes and creating new opportunities for designers.",
      category: "UX Design",
      author: "Lisa Chen",
      date: "Dec 5, 2024",
      readTime: "9 min read",
      views: "2.2K",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      featured: false
    },
    {
      id: 6,
      title: "Machine Learning in Business: Real-World Applications",
      excerpt: "Discover practical applications of machine learning in business operations and decision-making processes.",
      category: "Data Science",
      author: "Alex Thompson",
      date: "Dec 3, 2024",
      readTime: "11 min read",
      views: "1.9K",
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      featured: false
    }
  ]

  const resources = [
    {
      title: "Product Management Framework Guide",
      type: "PDF",
      size: "2.4 MB",
      downloads: "1.2K",
      icon: FileText,
      description: "Comprehensive guide to product management methodologies and frameworks."
    },
    {
      title: "UX Design Toolkit",
      type: "ZIP",
      size: "15.7 MB",
      downloads: "856",
      icon: Download,
      description: "Complete collection of UX design templates, wireframes, and resources."
    },
    {
      title: "Data Science Project Templates",
      type: "ZIP",
      size: "8.9 MB",
      downloads: "1.1K",
      icon: BookOpen,
      description: "Ready-to-use templates for data analysis and machine learning projects."
    },
    {
      title: "Career Development Workbook",
      type: "PDF",
      size: "3.1 MB",
      downloads: "2.3K",
      icon: Star,
      description: "Interactive workbook for planning and advancing your tech career."
    }
  ]

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === 'All' || article.category === activeCategory
    return matchesSearch && matchesCategory
  })

  const featuredArticle = articles.find(article => article.featured)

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
            Blog & Resources
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Stay ahead with industry insights, career advice, and practical resources 
            from product management, UX design, and data science experts.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
              <input
                type="text"
                placeholder="Search articles, resources, and insights..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/10 backdrop-blur-xl text-white placeholder-white/50 px-12 py-4 rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="py-24 bg-brand-off">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-brand-black mb-2">Featured Article</h2>
              <p className="text-brand-grayM">Our most popular and insightful content</p>
            </motion.div>

            <motion.div
              className="bg-white rounded-2xl overflow-hidden shadow-xl border border-brand-grayL/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-full">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-brand-red text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </div>
                </div>
                
                <div className="p-8 lg:p-12">
                  <div className="flex items-center space-x-4 text-sm text-brand-grayM mb-4">
                    <span className="bg-brand-red/10 text-brand-red px-2 py-1 rounded-full">
                      {featuredArticle.category}
                    </span>
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      {featuredArticle.date}
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      {featuredArticle.readTime}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl lg:text-3xl font-bold text-brand-black mb-4">
                    {featuredArticle.title}
                  </h3>
                  
                  <p className="text-brand-grayM leading-relaxed mb-6">
                    {featuredArticle.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-brand-grayM" />
                      <span className="text-brand-grayM">{featuredArticle.author}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-brand-grayM">
                      <Eye className="w-4 h-4" />
                      <span>{featuredArticle.views}</span>
                    </div>
                  </div>
                  
                  <Link
                    href={`/blog/${featuredArticle.id}`}
                    className="inline-flex items-center space-x-2 text-brand-red font-semibold hover:text-red-600 transition-colors mt-6"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Categories and Filters */}
      <section className="py-16 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            {/* Categories */}
            <div className="flex flex-wrap items-center space-x-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeCategory === category
                      ? 'bg-brand-red text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-white/50" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white/10 text-white border border-white/20 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-red"
              >
                <option value="Latest">Latest</option>
                <option value="Popular">Most Popular</option>
                <option value="Trending">Trending</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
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
              Latest Insights
            </h2>
            <p className="text-xl text-brand-grayM max-w-3xl mx-auto">
              Discover actionable insights and expert perspectives on product development, 
              design, and data science.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.filter(article => !article.featured).map((article, index) => (
              <motion.article
                key={article.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-brand-grayL/50 hover:shadow-xl transition-all duration-300 card-hover"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="relative h-48">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-brand-red text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {article.category}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-brand-grayM mb-3">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      {article.date}
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-brand-black mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  
                  <p className="text-brand-grayM text-sm leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-brand-grayM" />
                      <span className="text-brand-grayM text-sm">{article.author}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-brand-grayM text-sm">
                      <Eye className="w-4 h-4" />
                      <span>{article.views}</span>
                    </div>
                  </div>
                  
                  <Link
                    href={`/blog/${article.id}`}
                    className="inline-flex items-center space-x-2 text-brand-red font-semibold hover:text-red-600 transition-colors mt-4 text-sm"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-brand-grayM text-lg">No articles found matching your criteria.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Resources Section */}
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
              Free Resources
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Download our curated collection of templates, guides, and tools to accelerate 
              your learning and career growth.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((resource, index) => (
              <motion.div
                key={resource.title}
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-12 h-12 bg-brand-red rounded-xl flex items-center justify-center mb-4">
                  <resource.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-2">
                  {resource.title}
                </h3>
                
                <p className="text-white/70 text-sm mb-4 leading-relaxed">
                  {resource.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-white/50 mb-4">
                  <span>{resource.type}</span>
                  <span>{resource.size}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-white/70 text-sm">
                    {resource.downloads} downloads
                  </span>
                  
                  <button className="bg-brand-red text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition-colors flex items-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-24 bg-brand-off">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6">
              Stay Updated
            </h2>
            <p className="text-xl text-brand-grayM mb-12 leading-relaxed">
              Get the latest insights, career tips, and industry news delivered directly to your inbox.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white border border-brand-grayL/50 text-brand-black placeholder-brand-grayM focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent"
              />
              <button className="bg-brand-red text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors">
                Subscribe
              </button>
            </div>
            
            <p className="text-brand-grayM text-sm mt-4">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </motion.div>
        </div>
      </section>
      </div>
      <Footer />
    </>
  )
}

export default BlogPage
