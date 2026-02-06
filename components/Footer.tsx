'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'
import { useState, FormEvent } from 'react'

const NewsletterForm = () => {
  const [status, setStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setStatus('')

    const form = event.currentTarget
    const data = new FormData(form)

    try {
      const response = await fetch('https://formspree.io/f/myzoyley', {
        method: form.method,
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      })

      if (response.ok) {
        setStatus('Thanks for your submission!')
        form.reset()
      } else {
        const responseData = await response.json()
        if (responseData.errors) {
          setStatus(responseData.errors.map((error: { message: string }) => error.message).join(', '))
        } else {
          setStatus('Oops! There was a problem submitting your form')
        }
      }
    } catch (error) {
      setStatus('Oops! There was a problem submitting your form')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.div
      className="bg-gray-50 backdrop-blur-xl rounded-2xl p-8 mb-12 border border-gray-200"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="text-center max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold mb-4 text-gray-800">
          Stay Updated with Industry Insights
        </h3>
        <p className="text-gray-600 mb-6">
          Get the latest product management trends, UX design tips, and career advice delivered to your inbox.
        </p>
        
        <form id="newsletter-form" onSubmit={handleSubmit} action="https://formspree.io/f/myzoyley" method="POST" className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            className="flex-1 px-4 py-3 rounded-lg bg-white border border-gray-300 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent"
          />
          <button 
            type="submit"
            id="newsletter-form-button"
            disabled={isSubmitting}
            className="bg-brand-red text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Subscribe'}
          </button>
        </form>
        {status && (
          <p id="newsletter-form-status" className={`mt-4 text-sm ${status.includes('Thanks') ? 'text-green-600' : 'text-red-600'}`}>
            {status}
          </p>
        )}
      </div>
    </motion.div>
  )
}

const Footer = () => {
  const footerLinks = {
    programs: [
      { name: 'Product Management', href: '/programs/product-management' },
      { name: 'UX Design', href: '/programs/ux-design' },
      { name: 'Data Science', href: '/programs/data-science' },
      { name: 'Virtual Model Office', href: '/virtual-model-office' }
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Our Team', href: '/about#team' },
      { name: 'Career Services', href: '/career-services' },
      { name: 'Careers', href: '/careers' }
    ]
  }

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
    { name: 'LinkedIn', icon: Linkedin, href: '#' }
  ]

  return (
    <footer className="bg-white text-gray-800 w-full">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src="/logo.png" 
                alt="NextGenProduct Labs Logo" 
                className="h-14 w-auto"
              />
            </div>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              Innovate. Educate. Elevate. Transforming careers through immersive, industry-focused education. 
              Join the next generation of product leaders.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-600">
                <Mail className="w-4 h-4" />
                <a href="mailto:info@ngpls.com" className="hover:text-brand-red transition-colors">info@ngpls.com</a>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <Phone className="w-4 h-4" />
                <a href="tel:+919063032939" className="hover:text-brand-red transition-colors">+91 90630 32939</a>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          {/* Programs */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-lg mb-4 text-gray-800">Programs</h3>
            <ul className="space-y-2">
              {footerLinks.programs.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-brand-red transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-lg mb-4 text-gray-800">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-brand-red transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <NewsletterForm />

        {/* Bottom Footer */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-500 text-sm">
              © 2025 NextGenProduct Labs. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6">
              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="text-gray-500 hover:text-brand-red transition-colors"
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </Link>
                ))}
              </div>
              
              {/* Legal Links */}
              <div className="flex space-x-6 text-sm text-gray-500">
                <Link href="/privacy" className="hover:text-gray-800 transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-gray-800 transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
