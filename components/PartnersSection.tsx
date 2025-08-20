'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useRouter } from 'next/navigation'
import ProfileCard from './ProfileCard'

const PartnersSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const router = useRouter()

  const advisors = [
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
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section ref={ref} className="py-24 bg-brand-off">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6">
            Trusted Advisors
          </h2>
          <p className="text-xl text-brand-grayM max-w-3xl mx-auto">
            Connect with industry experts who guide our students through their 
            learning journey and provide real-world insights and mentorship.
          </p>
        </motion.div>

        {/* Advisors Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {advisors.map((advisor, index) => (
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

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <p className="text-brand-grayM mb-6">
            Discover more advisors and connect with industry experts
          </p>
          <button 
            onClick={() => router.push('/trusted-advisors')}
            className="inline-flex items-center space-x-2 bg-brand-red text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-600 transition-colors magnetic-button shadow-brand cursor-pointer"
          >
            <span>View More</span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default PartnersSection
