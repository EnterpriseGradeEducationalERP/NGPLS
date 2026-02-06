"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Linkedin } from 'lucide-react'
import Image from 'next/image'

interface Mentor {
    name: string
    role: string
    experience: string
    image: string
    linkedin: string
}

interface MentorsProps {
    title?: string
    subtitle?: string
    mentors?: Mentor[]
}

const Mentors: React.FC<MentorsProps> = ({
    title = "Learn from the Masters",
    subtitle = "Get direct guidance from industry veterans who have built and scaled products at top tech companies.",
    mentors = [
        {
            name: "Sarah Jenkins",
            role: "Senior Product Manager @ Google",
            experience: "12+ Years Exp",
            image: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=random", // Placeholder
            linkedin: "#"
        },
        {
            name: "David Chen",
            role: "Head of Product @ Spotify",
            experience: "15+ Years Exp",
            image: "https://ui-avatars.com/api/?name=David+Chen&background=random", // Placeholder
            linkedin: "#"
        }
    ]
}) => {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100 scroll-mt-24">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-brand-red font-bold tracking-wider uppercase text-sm mb-2 block">World-Class Mentorship</span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a365d] mb-4">
                        {title}
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        {subtitle}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {mentors.map((mentor, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 flex items-center gap-6"
                        >
                            <div className="relative w-24 h-24 flex-shrink-0">
                                <Image
                                    src={mentor.image}
                                    alt={mentor.name}
                                    fill
                                    className="rounded-full object-cover border-4 border-gray-50 bg-gray-100"
                                />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">{mentor.name}</h3>
                                <p className="text-brand-blue font-medium mb-1">{mentor.role}</p>
                                <p className="text-sm text-gray-500 mb-3">{mentor.experience}</p>

                                <a href={mentor.linkedin} className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#0077b5] transition-colors">
                                    <Linkedin className="w-4 h-4" />
                                    Connect on LinkedIn
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Mentors
