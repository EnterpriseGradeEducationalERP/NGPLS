'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react'
import { useForm, ValidationError } from '@formspree/react'

const ContactPage = () => {
  const [state, handleSubmit] = useForm("xkooozqn")

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'info@ngpls.com',
      link: 'mailto:info@ngpls.com'
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 90630 32939',
      link: 'tel:+919063032939'
    },
    {
      icon: MapPin,
      title: 'Address',
      value: '123 Innovation Drive, San Francisco, CA 94105',
      link: '#'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      value: 'Monday - Friday: 9:00 AM - 6:00 PM PST',
      link: '#'
    }
  ]

  const interests = [
    'Product Management Program',
    'UX Design Program',
    'Data Science Program',
    'Virtual Model Office',
    'Career Services',
    'Partnership Opportunities',
    'General Inquiry'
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
            Get in <span className="text-gradient"> Touch</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Ready to transform your career? Have questions about our programs?
            We&apos;d love to hear from you and help you take the next step.
          </motion.p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 bg-brand-off">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-brand-black mb-8">
                Send Us a Message
              </h2>

              {state.succeeded ? (
                <motion.div
                  className="text-center py-12"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-brand-black mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-brand-grayM">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-brand-grayM mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-brand-grayL/50 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-colors"
                        placeholder="Enter your first name"
                      />
                      <ValidationError
                        prefix="First Name"
                        field="firstName"
                        errors={state.errors}
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-brand-grayM mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-brand-grayL/50 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-colors"
                        placeholder="Enter your last name"
                      />
                      <ValidationError
                        prefix="Last Name"
                        field="lastName"
                        errors={state.errors}
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-brand-grayM mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-brand-grayL/50 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-colors"
                        placeholder="Enter your email"
                      />
                      <ValidationError
                        prefix="Email"
                        field="email"
                        errors={state.errors}
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-brand-grayM mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="w-full px-4 py-3 rounded-lg border border-brand-grayL/50 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-colors"
                        placeholder="Enter your phone number"
                      />
                      <ValidationError
                        prefix="Phone"
                        field="phone"
                        errors={state.errors}
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="interest" className="block text-sm font-medium text-brand-grayM mb-2">
                      I&apos;m interested in *
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-brand-grayL/50 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-colors"
                    >
                      <option value="">Select an option</option>
                      {interests.map((interest) => (
                        <option key={interest} value={interest}>
                          {interest}
                        </option>
                      ))}
                    </select>
                    <ValidationError
                      prefix="Interest"
                      field="interest"
                      errors={state.errors}
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-brand-grayM mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-brand-grayL/50 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-colors resize-none"
                      placeholder="Tell us more about your inquiry..."
                    />
                    <ValidationError
                      prefix="Message"
                      field="message"
                      errors={state.errors}
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={state.submitting}
                    className="w-full bg-brand-red text-white py-4 rounded-lg font-semibold text-lg hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {state.submitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-brand-black mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    className="flex items-start space-x-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-12 h-12 bg-brand-red rounded-lg flex items-center justify-center flex-shrink-0">
                      {React.createElement(info.icon, { className: "w-6 h-6 text-white" })}
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-brand-black mb-1">
                        {info.title}
                      </h3>
                      <a
                        href={info.link}
                        className="text-brand-grayM hover:text-brand-red transition-colors"
                      >
                        {info.value}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Office Hours */}
              <div className="mt-12 p-6 bg-white rounded-2xl shadow-lg border border-brand-grayL/50">
                <h3 className="text-xl font-semibold text-brand-black mb-4">
                  Office Hours
                </h3>
                <div className="space-y-2 text-brand-grayM">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM PST</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>10:00 AM - 2:00 PM PST</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* FAQ Section */}
      <section className="py-24 bg-brand-off">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-brand-grayM max-w-3xl mx-auto">
              Get quick answers to common questions about our programs and services.
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: "How long does it take to complete a program?",
                answer: "Our programs range from 10-14 weeks depending on the track. Product Management is 12 weeks, UX Design is 10 weeks, and Data Science is 14 weeks."
              },
              {
                question: "What are the admission requirements?",
                answer: "We look for motivated individuals with a passion for learning. While some programs have prerequisites, we evaluate each applicant individually based on their background and goals."
              },
              {
                question: "Do you offer job placement assistance?",
                answer: "Yes! Our career services team works closely with students to prepare for interviews, build portfolios, and connect with our network of industry partners."
              },
              {
                question: "Can I work while taking the program?",
                answer: "Absolutely! Our programs are designed for working professionals with flexible schedules and evening/weekend options available."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg border border-brand-grayL/50"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-lg font-semibold text-brand-black mb-3">
                  {faq.question}
                </h3>
                <p className="text-brand-grayM leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
