"use client"

import React, { isValidElement } from 'react'
import { motion } from 'framer-motion'
import { FileText, Map, BarChart3, LucideIcon } from 'lucide-react'

interface Project {
    title: string
    description: string
    icon: any // Accepts LucideIcon component OR ReactNode
    color: string
    bg: string
}

interface PortfolioShowcaseProps {
    title?: string
    subtitle?: string
    projects?: Project[]
}

const PortfolioShowcase: React.FC<PortfolioShowcaseProps> = ({
    title = "What You Will Build",
    subtitle = "Don't just learn theory. Build a portfolio of real-world artifacts that proves your skills to hiring managers.",
    projects = [
        {
            title: "PRD Document",
            description: "Create a comprehensive Product Requirement Document for a real-world feature.",
            icon: FileText,
            color: "text-blue-500",
            bg: "bg-blue-50"
        },
        {
            title: "Roadmap & Strategy",
            description: "Build a prioritized product roadmap using RICE/MoSCoW frameworks.",
            icon: Map,
            color: "text-purple-500",
            bg: "bg-purple-50"
        },
        {
            title: "Growth Dashboard",
            description: "Design a metrics dashboard to track acquisition, retention, and revenue.",
            icon: BarChart3,
            color: "text-green-500",
            bg: "bg-green-50"
        }
    ]
}) => {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 border-t border-gray-100">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-brand-red font-bold tracking-wider uppercase text-sm mb-2 block">Practical Learning</span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a365d] mb-4">
                        {title}
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        {subtitle}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {projects.map((project, index) => {
                        const Icon = project.icon
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ y: -5 }}
                                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all border border-gray-100"
                            >
                                <div className={`w-14 h-14 ${project.bg} ${project.color} rounded-xl flex items-center justify-center mb-6`}>
                                    {isValidElement(Icon) ? (
                                        Icon
                                    ) : (
                                        <Icon className="w-7 h-7" strokeWidth={2.5} />
                                    )}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {project.description}
                                </p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default PortfolioShowcase
