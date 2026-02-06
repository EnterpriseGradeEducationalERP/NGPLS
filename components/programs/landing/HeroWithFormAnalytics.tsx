"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, BarChart2, TrendingUp, Users } from 'lucide-react'

interface HeroWithFormAnalyticsProps {
    title: string
    subtitle: string
}

const HeroWithFormAnalytics: React.FC<HeroWithFormAnalyticsProps> = ({ title, subtitle }) => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        currentRole: '',
        experience: '',
        preferredBatch: '',
        goal: ''
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        alert('Thanks! Our team will contact you within 24 hours.')
    }

    return (
        <section className="relative bg-[#0F172A] text-white pt-40 pb-[60px] px-4 sm:px-6 lg:px-8 min-h-[100vh] flex items-center overflow-hidden">
            {/* Background Gradient & Decoration */}
            <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[80px]" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10 w-full">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
                            {title}
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-lg leading-relaxed">
                            {subtitle}
                        </p>

                        <div className="space-y-4 mb-10">
                            {[
                                "Master Mixpanel, Amplitude, and SQL",
                                "Build Retention Strategies & Growth Loops",
                                "Run A/B Tests & Experiments confidently",
                                "Analyze User Behavior & Funnels"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 text-lg text-gray-200">
                                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>

                        {/* Cohort Start Date CTA Strip */}
                        <div className="inline-flex flex-wrap items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm mb-10 w-full sm:w-auto">
                            <div>
                                <div className="text-xs text-green-400 font-bold uppercase tracking-wider mb-1">Next Batch Starts</div>
                                <div className="text-sm font-semibold text-white">Feb 15 | Limited Seats</div>
                            </div>
                            <div className="h-8 w-[1px] bg-white/20 hidden sm:block" />
                            <div className="flex gap-3 w-full sm:w-auto">
                                <button onClick={() => document.getElementById('enroll-form')?.scrollIntoView({ behavior: 'smooth' })} className="flex-1 sm:flex-none text-xs bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg font-bold transition-colors shadow-lg shadow-green-600/30">
                                    Apply Now
                                </button>
                                <button className="flex-1 sm:flex-none text-xs border border-white/30 hover:bg-white/10 text-white px-5 py-2.5 rounded-lg font-bold transition-colors">
                                    Syllabus
                                </button>
                            </div>
                        </div>

                        {/* Quick Proof Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10 pt-8">
                            <div>
                                <div className="text-3xl font-bold text-white">500+</div>
                                <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Learners</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-blue-400">8</div>
                                <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Weeks</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-green-400">12+</div>
                                <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Tools</div>
                            </div>
                            <div>
                                <div className="text-sm font-bold text-gray-200 mt-2">Live Projects + Case Studies</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Form */}
                    <div className="flex justify-center lg:justify-end">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="bg-white text-gray-900 rounded-2xl shadow-2xl p-6 w-full max-w-md lg:w-[450px]"
                        >
                            <div className="text-center mb-6">
                                <h3 className="text-2xl font-bold text-gray-900">
                                    Start Your Growth Journey
                                </h3>
                                <p className="text-sm text-gray-500 mt-2">
                                    Apply now to get batch details and curriculum.
                                </p>
                            </div>

                            <form id="enroll-form" onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <input
                                        required
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all"
                                        placeholder="Full Name"
                                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        required
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all"
                                        placeholder="Email Address"
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <input
                                        type="tel"
                                        required
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all"
                                        placeholder="Phone Number"
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <select
                                        required
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all"
                                        onChange={(e) => setFormData({ ...formData, currentRole: e.target.value })}
                                    >
                                        <option value="">Current Role</option>
                                        <option value="student">Student</option>
                                        <option value="analyst">Data Analyst</option>
                                        <option value="pm">Product Manager</option>
                                        <option value="marketing">Marketing</option>
                                        <option value="founder">Founder</option>
                                        <option value="other">Other</option>
                                    </select>

                                    <select
                                        required
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all"
                                        onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                    >
                                        <option value="">Experience</option>
                                        <option value="0-1">0–1 Years</option>
                                        <option value="1-3">1–3 Years</option>
                                        <option value="3+">3+ Years</option>
                                    </select>
                                </div>

                                <div>
                                    <select
                                        required
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all"
                                        onChange={(e) => setFormData({ ...formData, preferredBatch: e.target.value })}
                                    >
                                        <option value="">Preferred Batch</option>
                                        <option value="weekend">Weekend Batch</option>
                                        <option value="weekday">Weekday Batch</option>
                                    </select>
                                </div>

                                <div>
                                    <textarea
                                        rows={3}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all resize-none"
                                        placeholder="What's your biggest challenge with product analytics?"
                                        onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-green-600/30 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    Submit Application
                                </button>

                                <div className="flex items-center justify-center gap-2 text-xs text-gray-500 pt-2">
                                    <span className="flex items-center gap-1">
                                        🔒 Zero spam policy.
                                    </span>
                                </div>
                            </form>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default HeroWithFormAnalytics
