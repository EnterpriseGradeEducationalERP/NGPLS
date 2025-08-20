'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Programs', href: '/programs' },
    { name: 'Trusted Advisors', href: '/trusted-advisors' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
         <motion.header
       className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 rounded-[30px] mt-5 mx-5 ${
         isScrolled 
           ? 'bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-lg' 
           : 'bg-white/90 backdrop-blur-md border-b border-gray-200'
       }`}
       initial={{ y: -100 }}
       animate={{ y: 0 }}
       transition={{ duration: 0.6, ease: 'easeOut' }}
     >
             <div className="w-full px-4 sm:px-6 lg:px-8 pr-16 py-5">
         <div className="flex justify-between items-center min-h-[60px]">
                     {/* Logo */}
           <Link href="/" className="flex items-center space-x-3 group">
             <div className="flex items-center">
               <img 
                 src="/logo.png" 
                 alt="NexxtGenProduct Labs Logo" 
                 className="h-16 w-auto group-hover:scale-105 transition-transform duration-300"
               />
             </div>
           </Link>

                     {/* Desktop Navigation */}
           <nav className="hidden lg:flex items-center space-x-6">
             {navigation.map((item) => (
               <Link
                 key={item.name}
                 href={item.href}
                 className="text-gray-800 font-medium hover:text-brand-red transition-colors py-2 px-3 rounded-lg hover:bg-gray-100 transition-all duration-300"
               >
                 {item.name}
               </Link>
             ))}
           </nav>

                     {/* CTA Button */}
           <div className="hidden lg:block">
             <Link
               href="/contact"
               className="bg-gradient-to-r from-brand-red to-red-600 text-white px-8 py-3 rounded-xl font-bold hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
             >
               Enroll Now
             </Link>
           </div>

                     {/* Mobile Menu Button */}
           <button
             className="lg:hidden text-gray-800 p-3 rounded-lg hover:bg-gray-100 transition-colors"
             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
           >
             {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
           </button>
        </div>
      </div>

             {/* Mobile Menu */}
       <AnimatePresence>
         {isMobileMenuOpen && (
           <motion.div
             className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200 shadow-2xl"
             initial={{ opacity: 0, height: 0 }}
             animate={{ opacity: 1, height: 'auto' }}
             exit={{ opacity: 0, height: 0 }}
             transition={{ duration: 0.3 }}
           >
            <div className="px-4 py-6 space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-gray-800 font-medium hover:text-brand-red py-3 px-4 rounded-lg hover:bg-gray-100 transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
                             <div className="pt-4">
                 <Link
                   href="/contact"
                   className="block w-full bg-gradient-to-r from-brand-red to-red-600 text-white px-6 py-4 rounded-xl font-bold text-center hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg"
                   onClick={() => setIsMobileMenuOpen(false)}
                 >
                   Enroll Now
                 </Link>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Header
