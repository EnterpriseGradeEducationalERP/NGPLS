"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { useForm, ValidationError } from '@formspree/react'

interface HeroWithFormAIProps {
    title: string
    subtitle: string
    formId?: string
}

const HeroWithFormAI: React.FC<HeroWithFormAIProps> = ({ title, subtitle, formId }) => {
    // If no formId is passed, use a default placeholder or rely on parent handling, 
    // but hooks must be unconditional.
    const [state, handleSubmit] = useForm(formId || "ai_default")

    if (state.succeeded) {
        return (
            <section className="relative bg-brand-black text-white pt-40 pb-[60px] px-4 sm:px-6 lg:px-8 min-h-[100vh] flex items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white text-gray-900 rounded-2xl shadow-2xl p-10 max-w-md w-full text-center"
                >
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h3>
                    <p className="text-gray-600">
                        Thanks! Our team will contact you shortly with batch details and next steps.
                    </p>
                </motion.div>
            </section>
        )
    }

    return (
        <section className="relative bg-brand-black text-white pt-40 pb-[60px] px-4 sm:px-6 lg:px-8 min-h-[100vh] flex items-center">
            {/* Background Gradient & Decoration */}
            <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-900/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10 w-full">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
                            {title}
                        </h1>

                        <div className="space-y-3 mb-8">
                            <div className="flex items-center gap-2 text-lg text-gray-200">
                                <CheckCircle className="w-5 h-5 text-brand-red flex-shrink-0" />
                                <span>Live Online + Recordings</span>
                            </div>
                            <div className="flex items-center gap-2 text-lg text-gray-200">
                                <CheckCircle className="w-5 h-5 text-brand-red flex-shrink-0" />
                                <span>Industry Use Cases + Capstone Project</span>
                            </div>
                            <div className="flex items-center gap-2 text-lg text-gray-200">
                                <CheckCircle className="w-5 h-5 text-brand-red flex-shrink-0" />
                                <span>AI PRD + Roadmap + Metrics Strategy</span>
                            </div>
                            <div className="flex items-center gap-2 text-lg text-gray-200">
                                <CheckCircle className="w-5 h-5 text-brand-red flex-shrink-0" />
                                <span>Mentorship + Career Support</span>
                            </div>
                        </div>

                        {/* Cohort Start Date CTA Strip */}
                        <div className="inline-flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm mb-10 w-full sm:w-auto">
                            <div>
                                <div className="text-xs text-brand-red font-bold uppercase tracking-wider mb-1">Next Batch Starts</div>
                                <div className="text-sm font-semibold text-white">Jan 25 | Limited Seats Available</div>
                            </div>
                            <div className="h-8 w-[1px] bg-white/20" />
                            <div className="flex gap-3">
                                <button onClick={() => document.getElementById('enroll-form')?.scrollIntoView({ behavior: 'smooth' })} className="text-xs bg-brand-red hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold transition-colors">
                                    Apply Now
                                </button>
                                <button className="text-xs border border-white/30 hover:bg-white/10 text-white px-4 py-2 rounded-lg font-bold transition-colors">
                                    Download Curriculum
                                </button>
                            </div>
                        </div>

                        {/* Quick Proof Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10 pt-8">
                            <div>
                                <div className="text-3xl font-bold text-white">100+</div>
                                <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Learners Trained</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-blue-400">8–10</div>
                                <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Weeks Program</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-green-400">2–3</div>
                                <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Live Sessions/Week</div>
                            </div>
                            <div>
                                <div className="text-sm font-bold text-gray-200 mt-2">Capstone + Portfolio Build</div>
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
                                    Get Started — Apply Now
                                </h3>
                                <p className="text-sm text-gray-500 mt-2">
                                    Fill the form and our team will contact you with batch details, fee structure, and curriculum.
                                </p>
                            </div>

                            <form id="enroll-form" onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <input
                                        name="fullName"
                                        required
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                                        placeholder="Full Name"
                                    />
                                    <ValidationError prefix="Full Name" field="fullName" errors={state.errors} className="text-red-500 text-xs mt-1" />
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                                        placeholder="Email Address"
                                    />
                                    <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-xs mt-1" />
                                </div>
                                <div>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                                        placeholder="Phone Number"
                                    />
                                    <ValidationError prefix="Phone" field="phone" errors={state.errors} className="text-red-500 text-xs mt-1" />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <select
                                        name="currentRole"
                                        required
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                                    >
                                        <option value="">Current Role</option>
                                        <option value="student">Student</option>
                                        <option value="developer">Developer / Engineer</option>
                                        <option value="pm">Product Manager</option>
                                        <option value="analyst">Business Analyst</option>
                                        <option value="marketing">Marketing / Growth</option>
                                        <option value="founder">Founder</option>
                                        <option value="other">Other</option>
                                    </select>

                                    <select
                                        name="experience"
                                        required
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                                    >
                                        <option value="">Experience</option>
                                        <option value="0-1">0–1 Years</option>
                                        <option value="1-3">1–3 Years</option>
                                        <option value="3+">3+ Years</option>
                                    </select>
                                </div>

                                <div>
                                    <select
                                        name="preferredBatch"
                                        required
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                                    >
                                        <option value="">Preferred Batch</option>
                                        <option value="weekend">Weekend Batch</option>
                                        <option value="weekday">Weekday Batch</option>
                                    </select>
                                </div>

                                <div>
                                    <textarea
                                        name="goal"
                                        rows={3}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all resize-none"
                                        placeholder="Tell us what you want to achieve from this program..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={state.submitting}
                                    className="w-full bg-brand-red hover:bg-red-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-brand-red/30 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {state.submitting ? 'Submitting...' : 'Submit Application'}
                                </button>

                                <div className="text-center space-y-3 pt-2">
                                    <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                                        <span className="flex items-center gap-1">
                                            🔒 We respect your privacy. No spam.
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-2.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
                                    >
                                        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                                        Get Details on WhatsApp
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default HeroWithFormAI
