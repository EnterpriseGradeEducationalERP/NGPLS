"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { FileText, Users, Linkedin, Briefcase } from 'lucide-react'

interface Service {
    icon: React.ReactNode
    title: string
    description: string
}

interface CareerServicesProps {
    title?: React.ReactNode
    subtitle?: string
    services?: Service[]
}

const CareerServices: React.FC<CareerServicesProps> = ({
    title = <h2 className="text-3xl md:text-5xl font-bold mb-6">Not Just a Course.<br /><span className="text-brand-red">A Career Launchpad.</span></h2>,
    subtitle = "Our commitment doesn't end with the curriculum. We provide comprehensive career support designed to help you land your dream Product Management role.",
    services = [
        {
            icon: <FileText className="w-6 h-6" />,
            title: "Resume & Portfolio Review",
            description: "We help you craft a resume that passes ATS and a portfolio that showcases your product thinking."
        },
        {
            icon: <Users className="w-6 h-6" />,
            title: "1:1 Mock Interviews",
            description: "Practice real PM interview questions with senior product leaders and get detailed feedback."
        },
        {
            icon: <Linkedin className="w-6 h-6" />,
            title: "LinkedIn Optimization",
            description: "Optimize your profile to attract recruiters and build your personal brand in the product space."
        },
        {
            icon: <Briefcase className="w-6 h-6" />,
            title: "Job Search Strategy",
            description: "Learn how to find unlisted roles, network effectively, and negotiate your salary."
        }
    ]
}) => {
    return (
        <section className="py-20 bg-brand-black text-white px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800 via-brand-black to-brand-black" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        {typeof title === 'string' ? <h2 className="text-3xl md:text-5xl font-bold mb-6" dangerouslySetInnerHTML={{ __html: title }} /> : title}

                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            {subtitle}
                        </p>
                        <div className="inline-block bg-white/10 backdrop-blur-md px-6 py-3 rounded-xl border border-white/10">
                            <span className="text-2xl font-bold text-white">92%</span>
                            <span className="ml-2 text-gray-400">of our students land a PM role within 6 months.</span>
                        </div>

                        <div className="mt-8 flex gap-4">
                            <button className="bg-brand-red hover:bg-red-600 text-white px-6 py-3 rounded-lg font-bold transition-colors">
                                Apply Now
                            </button>
                            <button className="bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 rounded-lg font-bold transition-colors flex items-center gap-2">
                                Talk to a Mentor
                            </button>
                        </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors"
                            >
                                <div className="w-12 h-12 bg-gradient-to-br from-brand-red to-red-900 rounded-xl flex items-center justify-center mb-4 text-white">
                                    {service.icon}
                                </div>
                                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                                <p className="text-sm text-gray-400 leading-relaxed">
                                    {service.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CareerServices
