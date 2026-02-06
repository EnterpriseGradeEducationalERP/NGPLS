"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { useForm, ValidationError } from '@formspree/react'

interface HeroWithFormCompactProps {
    title: string
    subtitle: string
    stats: {
        courses: string
        students: string
        sessions: string
    }
    formId?: string
}

const HeroWithFormCompact: React.FC<HeroWithFormCompactProps> = ({ title, subtitle, stats, formId }) => {
    const [state, handleSubmit] = useForm(formId || "default_placeholder")

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id)
        if (element) {
            const headerOffset = 100
            const elementPosition = element.getBoundingClientRect().top
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
        }
    }

    if (state.succeeded) {
        return (
            <section className="relative bg-brand-black text-white pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-[60vh] flex items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white text-gray-900 rounded-2xl shadow-2xl p-10 max-w-md w-full text-center"
                >
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h3>
                    <p className="text-gray-600">
                        Thank you for applying. Our counseling team will contact you shortly via WhatsApp or Phone.
                    </p>
                </motion.div>
            </section>
        )
    }

    return (
        <>
            {/* Hero Section */}
            <section className="relative bg-brand-black text-white pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
                {/* Background Gradient & Decoration */}
                <div className="absolute top-0 left-0 w-full h-full z-0">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-red/10 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/4" />
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                        {/* Left Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="space-y-6"
                        >
                            <div className="inline-block bg-brand-red px-4 py-1.5 rounded-full text-sm font-bold mb-4 shadow-lg shadow-brand-red/20 border border-white/10">
                                One-Time Registration...
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                                {title}
                            </h1>

                            <p className="text-xl text-brand-red font-semibold">
                                ✅ Get job-ready in 8–12 weeks with projects, mentorship & interview prep.
                            </p>

                            <p className="text-lg text-gray-300 max-w-lg leading-relaxed border-l-4 border-brand-red pl-6">
                                {subtitle}
                            </p>

                            {/* Quick Proof Stats */}
                            <div className="flex flex-wrap gap-6 pt-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white/10 rounded-lg">
                                        <CheckCircle className="w-5 h-5 text-brand-red" />
                                    </div>
                                    <div>
                                        <div className="font-bold text-white">{stats.courses}</div>
                                        <div className="text-xs text-gray-400">Hiring-ready Projects</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white/10 rounded-lg">
                                        <CheckCircle className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <div>
                                        <div className="font-bold text-white">{stats.students}</div>
                                        <div className="text-xs text-gray-400">Learners Trained</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white/10 rounded-lg">
                                        <CheckCircle className="w-5 h-5 text-green-400" />
                                    </div>
                                    <div>
                                        <div className="font-bold text-white">1:1</div>
                                        <div className="text-xs text-gray-400">Mentor Feedback</div>
                                    </div>
                                </div>
                            </div>

                            {/* Cohort Start Date CTA Strip */}
                            <div className="inline-flex flex-wrap items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm mt-6">
                                <div>
                                    <div className="text-xs text-brand-red font-bold uppercase tracking-wider mb-1">Next Batch Starts</div>
                                    <div className="text-sm font-semibold text-white">Jan 25 | Limited Seats</div>
                                </div>
                                <div className="h-8 w-[1px] bg-white/20 hidden sm:block" />
                                <div className="flex gap-3 w-full sm:w-auto">
                                    <button 
                                        onClick={() => document.getElementById('enroll-form')?.scrollIntoView({ behavior: 'smooth' })} 
                                        className="flex-1 sm:flex-none text-xs bg-brand-red hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold transition-colors"
                                    >
                                        Apply Now
                                    </button>
                                    <button 
                                        onClick={() => scrollToSection('curriculum')}
                                        className="flex-1 sm:flex-none text-xs border border-white/30 hover:bg-white/10 text-white px-4 py-2 rounded-lg font-bold transition-colors"
                                    >
                                        Curriculum
                                    </button>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Form - Sticky on scroll */}
                        <div className="flex justify-center lg:justify-end">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="bg-white text-gray-900 rounded-2xl shadow-2xl p-4 w-full max-w-md lg:w-[420px] lg:sticky lg:top-24"
                            >
                                <div className="text-center mb-4">
                                    <h3 className="text-xl font-bold">
                                        Fill Your Details to Get <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-red to-red-600">Instant Access!</span>
                                    </h3>
                                </div>

                                <form id="enroll-form" onSubmit={handleSubmit} className="space-y-3">
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="space-y-0.5">
                                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">First Name *</label>
                                            <input
                                                name="firstName"
                                                required
                                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                                                placeholder="John"
                                            />
                                            <ValidationError prefix="First Name" field="firstName" errors={state.errors} className="text-red-500 text-[10px]" />
                                        </div>
                                        <div className="space-y-0.5">
                                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Last Name *</label>
                                            <input
                                                name="lastName"
                                                required
                                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                                                placeholder="Doe"
                                            />
                                            <ValidationError prefix="Last Name" field="lastName" errors={state.errors} className="text-red-500 text-[10px]" />
                                        </div>
                                    </div>

                                    <div className="space-y-0.5">
                                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Email Address *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                                            placeholder="john@example.com"
                                        />
                                        <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-[10px]" />
                                    </div>

                                    <div className="space-y-0.5">
                                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Phone Number *</label>
                                        <div className="flex">
                                            <select
                                                name="countryCode"
                                                className="bg-gray-100 border border-gray-200 border-r-0 rounded-l-lg p-2 text-sm text-gray-900 font-medium focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none cursor-pointer"
                                                defaultValue="+91"
                                            >
                                                <option value="+91">IN +91</option>
                                                <option value="+1">US +1</option>
                                                <option value="+44">UK +44</option>
                                                <option value="+971">UAE +971</option>
                                                <option value="+65">SG +65</option>
                                            </select>
                                            <input
                                                type="tel"
                                                name="phone"
                                                required
                                                className="w-full bg-gray-50 border border-gray-200 rounded-r-lg p-2 text-sm text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                                                placeholder="98765 43210"
                                            />
                                        </div>
                                        <ValidationError prefix="Phone" field="phone" errors={state.errors} className="text-red-500 text-[10px]" />
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="space-y-0.5">
                                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Current Role</label>
                                            <select
                                                name="currentRole"
                                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm text-gray-900 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                                            >
                                                <option value="" className="text-gray-400">Select...</option>
                                                <option value="student">Student</option>
                                                <option value="working">Working Pro</option>
                                                <option value="freelancer">Freelancer</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                        <div className="space-y-0.5">
                                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Goal</label>
                                            <select
                                                name="goal"
                                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm text-gray-900 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                                            >
                                                <option value="" className="text-gray-400">Select...</option>
                                                <option value="become_pm">Become PM</option>
                                                <option value="upskill">Upskill</option>
                                                <option value="switch_career">Switch Career</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-0.5">
                                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Experience Level</label>
                                        <select
                                            name="experience"
                                            className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm text-gray-900 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                                        >
                                            <option value="" className="text-gray-400">Select Level...</option>
                                            <option value="student">Student / Fresher</option>
                                            <option value="1-3">1-3 Years</option>
                                            <option value="3-5">3-5 Years</option>
                                            <option value="5+">5+ Years</option>
                                        </select>
                                    </div>

                                    <div className="space-y-2 pt-1 border-t border-gray-100 mt-2">
                                        <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wide text-left">
                                            Book Free Masterclass
                                        </h4>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="space-y-0.5">
                                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Select Date *</label>
                                                <input
                                                    type="date"
                                                    name="date"
                                                    required
                                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm text-gray-900 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                                                />
                                            </div>
                                            <div className="space-y-0.5">
                                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Select Time *</label>
                                                <select
                                                    name="time"
                                                    required
                                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm text-gray-900 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                                                >
                                                    <option value="" className="text-gray-400">Select Time...</option>
                                                    <option value="10:00 AM">10:00 AM</option>
                                                    <option value="02:00 PM">02:00 PM</option>
                                                    <option value="06:00 PM">06:00 PM</option>
                                                    <option value="08:00 PM">08:00 PM</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-2 pt-1">
                                        <input type="checkbox" name="whatsappConsent" required className="mt-0.5 accent-brand-red" defaultChecked />
                                        <p className="text-[10px] text-gray-500 leading-tight">
                                            I agree to receive WhatsApp notifications.
                                        </p>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={state.submitting}
                                        className="w-full bg-gradient-to-r from-brand-red to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-brand-red/30 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {state.submitting ? 'Submitting...' : 'Book Free Masterclass'}
                                        <ArrowRight className="w-4 h-4" />
                                    </button>

                                    <div className="text-center space-y-3 pt-2">
                                        <div className="flex items-center justify-center gap-4 text-[10px] text-gray-400">
                                            <span className="flex items-center gap-1">
                                                <CheckCircle className="w-3 h-3 text-green-500" /> No spam.
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <CheckCircle className="w-3 h-3 text-green-500" /> Secure data.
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
        </>
    )
}

export default HeroWithFormCompact
