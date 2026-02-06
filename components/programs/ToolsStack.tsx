"use client"

import React from 'react'
import { motion } from 'framer-motion'

interface Tool {
    name: string
    category: string
    image?: string // Optional image URL
}

interface ToolsStackProps {
    tools: Tool[]
}

const ToolsStack: React.FC<ToolsStackProps> = ({ tools }) => {
    return (
        <section className="py-16 bg-brand-off">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-4">Master the Modern Product Stack</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        We don't just teach theory. You'll get hands-on experience with the industry-standard tools used by top product teams.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {tools.map((tool, index) => (
                        <motion.div
                            key={tool.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            viewport={{ once: true }}
                            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center hover:shadow-md transition-shadow group"
                        >
                            {/* Fallback to text if no image, or placeholder icon */}
                            <div className="w-12 h-12 bg-gray-50 rounded-xl mb-3 flex items-center justify-center group-hover:bg-brand-red/5 transition-colors">
                                <span className="text-xl font-bold text-gray-400 group-hover:text-brand-red">
                                    {tool.name.charAt(0)}
                                </span>
                            </div>
                            <h3 className="font-semibold text-gray-900">{tool.name}</h3>
                            <p className="text-xs text-gray-500 mt-1">{tool.category}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ToolsStack
