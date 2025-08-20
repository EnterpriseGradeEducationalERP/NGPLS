'use client'

import { useState, useRef, useEffect, useMemo } from 'react'
import { motion, useInView } from 'framer-motion'
import { Search, Filter, Users, Award, Clock, Star } from 'lucide-react'
import ProfileCard from '@/components/ProfileCard'
import Footer from '@/components/Footer'

const TrustedAdvisorsPage = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [searchQuery, setSearchQuery] = useState('')
  const [visibleAdvisors, setVisibleAdvisors] = useState(8)
  const [filteredAdvisors, setFilteredAdvisors] = useState<any[]>([])

  const allAdvisors = useMemo(() => [
    {
      name: "Sarah Chen",
      title: "Senior Product Manager",
      handle: "sarahchen",
      status: "Available",
      contactText: "Contact Me",
      avatarUrl: "/A1.png",
      miniAvatarUrl: "/A1.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Sarah clicked')
    },
    {
      name: "Marcus Rodriguez",
      title: "UX Design Lead",
      handle: "marcusdesign",
      status: "Online",
      contactText: "Contact Me",
      avatarUrl: "/A2.png",
      miniAvatarUrl: "/A2.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Marcus clicked')
    },
    {
      name: "Dr. Emily Watson",
      title: "Data Science Director",
      handle: "emilydata",
      status: "Available",
      contactText: "Contact Me",
      avatarUrl: "/A3.png",
      miniAvatarUrl: "/A3.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Emily clicked')
    },
    {
      name: "Alex Thompson",
      title: "Product Strategy Consultant",
      handle: "alexstrategy",
      status: "Available",
      contactText: "Contact Me",
      avatarUrl: "/A1.png",
      miniAvatarUrl: "/A1.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Alex clicked')
    },
    {
      name: "Maria Garcia",
      title: "UX Research Specialist",
      handle: "mariagarcia",
      status: "Online",
      contactText: "Contact Me",
      avatarUrl: "/A2.png",
      miniAvatarUrl: "/A2.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Maria clicked')
    },
    {
      name: "David Kim",
      title: "Machine Learning Engineer",
      handle: "davidkim",
      status: "Available",
      contactText: "Contact Me",
      avatarUrl: "/A3.png",
      miniAvatarUrl: "/A3.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact David clicked')
    },
    {
      name: "Lisa Wang",
      title: "Product Marketing Manager",
      handle: "lisawang",
      status: "Online",
      contactText: "Contact Me",
      avatarUrl: "/A1.png",
      miniAvatarUrl: "/A1.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Lisa clicked')
    },
    {
      name: "James Wilson",
      title: "Business Intelligence Analyst",
      handle: "jameswilson",
      status: "Available",
      contactText: "Contact Me",
      avatarUrl: "/A2.png",
      miniAvatarUrl: "/A2.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact James clicked')
    },
    {
      name: "Sophie Brown",
      title: "Design Systems Lead",
      handle: "sophiebrown",
      status: "Online",
      contactText: "Contact Me",
      avatarUrl: "/A3.png",
      miniAvatarUrl: "/A3.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Sophie clicked')
    },
    {
      name: "Michael Chen",
      title: "Agile Project Manager",
      handle: "michaelchen",
      status: "Available",
      contactText: "Contact Me",
      avatarUrl: "/A1.png",
      miniAvatarUrl: "/A1.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Michael clicked')
    },
    {
      name: "Rachel Green",
      title: "User Experience Architect",
      handle: "rachelgreen",
      status: "Online",
      contactText: "Contact Me",
      avatarUrl: "/A2.png",
      miniAvatarUrl: "/A2.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Rachel clicked')
    },
    {
      name: "Daniel Lee",
      title: "Data Engineering Lead",
      handle: "daniellee",
      status: "Available",
      contactText: "Contact Me",
      avatarUrl: "/A3.png",
      miniAvatarUrl: "/A3.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Daniel clicked')
    },
    {
      name: "Amanda Taylor",
      title: "Product Operations Manager",
      handle: "amandataylor",
      status: "Online",
      contactText: "Contact Me",
      avatarUrl: "/A1.png",
      miniAvatarUrl: "/A1.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Amanda clicked')
    },
    {
      name: "Robert Johnson",
      title: "Customer Success Director",
      handle: "robertjohnson",
      status: "Available",
      contactText: "Contact Me",
      avatarUrl: "/A2.png",
      miniAvatarUrl: "/A2.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Robert clicked')
    },
    {
      name: "Jennifer Davis",
      title: "Growth Marketing Strategist",
      handle: "jenniferdavis",
      status: "Online",
      contactText: "Contact Me",
      avatarUrl: "/A3.png",
      miniAvatarUrl: "/A3.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Jennifer clicked')
    },
    {
      name: "Christopher Martinez",
      title: "Technical Product Manager",
      handle: "chrismartinez",
      status: "Available",
      contactText: "Contact Me",
      avatarUrl: "/A1.png",
      miniAvatarUrl: "/A1.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Christopher clicked')
    },
    {
      name: "Jessica White",
      title: "Design Thinking Facilitator",
      handle: "jessicawhite",
      status: "Online",
      contactText: "Contact Me",
      avatarUrl: "/A2.png",
      miniAvatarUrl: "/A2.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Jessica clicked')
    },
    {
      name: "Kevin Anderson",
      title: "Business Strategy Consultant",
      handle: "kevinanderson",
      status: "Available",
      contactText: "Contact Me",
      avatarUrl: "/A3.png",
      miniAvatarUrl: "/A3.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Kevin clicked')
    },
    {
      name: "Nicole Clark",
      title: "Product Analytics Lead",
      handle: "nicoleclark",
      status: "Online",
      contactText: "Contact Me",
      avatarUrl: "/A1.png",
      miniAvatarUrl: "/A1.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Nicole clicked')
    },
    {
      name: "Steven Lewis",
      title: "Innovation Manager",
      handle: "stevenlewis",
      status: "Available",
      contactText: "Contact Me",
      avatarUrl: "/A2.png",
      miniAvatarUrl: "/A2.png",
      showUserInfo: true,
      enableTilt: true,
      enableMobileTilt: false,
      onContactClick: () => console.log('Contact Steven clicked')
    }
  ], [])

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredAdvisors(allAdvisors)
    } else {
      const filtered = allAdvisors.filter(advisor => 
        advisor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        advisor.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setFilteredAdvisors(filtered)
    }
    setVisibleAdvisors(8)
  }, [searchQuery, allAdvisors])

  const handleLoadMore = () => {
    setVisibleAdvisors(prev => Math.min(prev + 4, filteredAdvisors.length))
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8
      }
    }
  }

  return (
         <main className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
                    {/* Hero Section */}
                 <section className="relative pt-40 pb-24 bg-gradient-to-br from-brand-black via-gray-900 to-brand-black overflow-hidden">
         <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Trusted Advisors
            </h1>
                         <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto mb-8 leading-relaxed">
               Connect with industry experts who guide our students through their learning journey 
               and provide real-world insights and mentorship.
             </p>
             <div className="flex flex-wrap justify-center gap-4 text-white/85">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span>20+ Expert Advisors</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                <span>Industry Leaders</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>24/7 Availability</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Find Your Perfect Mentor
            </h2>
            <p className="text-lg text-gray-600">
              Search by name or designation to find the right advisor for your needs
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative max-w-2xl mx-auto"
          >
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                         <input
               type="text"
               placeholder=""
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-brand-red focus:outline-none transition-colors shadow-lg text-gray-900 bg-white"
             />
            <Filter className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          </motion.div>
        </div>
      </section>

      {/* Advisors Grid Section */}
      <section ref={ref} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredAdvisors.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-20"
            >
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-600 mb-2">No Results Found</h3>
              <p className="text-gray-500">
                No advisors match your search criteria. Try adjusting your search terms.
              </p>
            </motion.div>
          ) : (
            <>
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {searchQuery ? `Search Results (${filteredAdvisors.length})` : 'All Advisors'}
                </h2>
                <p className="text-lg text-gray-600">
                  {searchQuery 
                    ? `Found ${filteredAdvisors.length} advisor${filteredAdvisors.length !== 1 ? 's' : ''} matching "${searchQuery}"`
                    : 'Browse our complete network of industry experts and mentors'
                  }
                </p>
              </motion.div>

              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                {filteredAdvisors.slice(0, visibleAdvisors).map((advisor, index) => (
                  <motion.div
                    key={advisor.name}
                    variants={itemVariants}
                    className="flex justify-center"
                  >
                    <ProfileCard
                      name={advisor.name}
                      title={advisor.title}
                      handle={advisor.handle}
                      status={advisor.status}
                      contactText={advisor.contactText}
                      avatarUrl={advisor.avatarUrl}
                      miniAvatarUrl={advisor.miniAvatarUrl}
                      showUserInfo={advisor.showUserInfo}
                      showContactButton={false}
                      enableTilt={advisor.enableTilt}
                      enableMobileTilt={advisor.enableMobileTilt}
                      onContactClick={advisor.onContactClick}
                    />
                  </motion.div>
                ))}
              </motion.div>

              {visibleAdvisors < filteredAdvisors.length && (
                <motion.div
                  className="text-center mt-16"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <button
                    onClick={handleLoadMore}
                    className="inline-flex items-center space-x-2 bg-brand-red text-white px-8 py-4 rounded-xl font-semibold hover:bg-red-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    <span>Load More Advisors</span>
                    <Users className="w-5 h-5" />
                  </button>
                  <p className="text-gray-500 mt-4">
                    Showing {visibleAdvisors} of {filteredAdvisors.length} advisors
                  </p>
                </motion.div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border border-blue-200">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-2">20+</h3>
              <p className="text-blue-700 font-medium">Expert Advisors</p>
            </div>
            <div className="p-8 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl border border-green-200">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-green-900 mb-2">95%</h3>
              <p className="text-green-700 font-medium">Success Rate</p>
            </div>
            <div className="p-8 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl border border-purple-200">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-purple-900 mb-2">500+</h3>
              <p className="text-purple-700 font-medium">Students Mentored</p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

export default TrustedAdvisorsPage
